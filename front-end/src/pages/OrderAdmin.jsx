
import React, { useEffect, useMemo, useState } from "react";
import {
  FiRefreshCw,
  FiShoppingBag,
  FiDollarSign,
  FiUsers,
  FiPackage,
  FiSearch,
  FiCalendar,
  FiX,
  FiMapPin,
  FiCreditCard,
  FiUser,
  FiMail,
  FiPhone,
  FiClock,
  FiHash,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";

import SummaryApi from "../components/Common/SummerCommon";
import Axios from "../utils/Axios";
import AxiosToastError from "../utils/AxiosToatsError";
import Loading from "../components/Loading";

const OrderAdmin = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [customDate, setCustomDate] = useState({
    from: "",
    to: "",
  });

  // Fetch Orders
  const fetchOrderData = async () => {
    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.getAllOrders,
      });

      const { data: responseData } = response;

      if (responseData.success) {
        setOrderData(responseData.data || []);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderData();
  }, []);

  // Group Products By Order ID
  const groupedOrders = useMemo(() => {
    const ordersMap = new Map();

    orderData.forEach((order) => {
      const orderId = order.orderId;

      if (!orderId) return;

      if (!ordersMap.has(orderId)) {
        ordersMap.set(orderId, {
          ...order,
          products: [],
        });
      }

      const currentOrder = ordersMap.get(orderId);

      currentOrder.products.push({
        ...order.product_details,
        productId: order.productId,
        quantity: Number(order.quantity || 1),
        itemTotalAmt: Number(order.itemTotalAmt || 0),
      });
    });

    return Array.from(ordersMap.values());
  }, [orderData]);

  // Date Helpers
  const startOfDay = (date) => {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);
    return result;
  };

  const endOfDay = (date) => {
    const result = new Date(date);
    result.setHours(23, 59, 59, 999);
    return result;
  };

  // Filter Orders
  const filteredOrders = useMemo(() => {
    const now = new Date();

    return groupedOrders
      .filter((order) => {
        if (filter === "all") return true;

        if (!order.createdAt) return false;

        const orderDate = new Date(order.createdAt);

        if (Number.isNaN(orderDate.getTime())) return false;

        if (filter === "today") {
          return (
            orderDate >= startOfDay(now) &&
            orderDate <= endOfDay(now)
          );
        }

        if (filter === "yesterday") {
          const yesterday = new Date(now);
          yesterday.setDate(yesterday.getDate() - 1);

          return (
            orderDate >= startOfDay(yesterday) &&
            orderDate <= endOfDay(yesterday)
          );
        }

        if (filter === "7days") {
          const date = new Date(now);
          date.setDate(date.getDate() - 6);

          return orderDate >= startOfDay(date);
        }

        if (filter === "30days") {
          const date = new Date(now);
          date.setDate(date.getDate() - 29);

          return orderDate >= startOfDay(date);
        }

        if (filter === "month") {
          const startMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            1
          );

          return orderDate >= startMonth;
        }

        if (filter === "custom") {
          if (customDate.from) {
            const from = startOfDay(
              new Date(`${customDate.from}T00:00:00`)
            );

            if (orderDate < from) return false;
          }

          if (customDate.to) {
            const to = endOfDay(
              new Date(`${customDate.to}T00:00:00`)
            );

            if (orderDate > to) return false;
          }

          return true;
        }

        return true;
      })
      .filter((order) => {
        if (!search.trim()) return true;

        const value = search.toLowerCase().trim();

        return (
          String(order.orderId || "")
            .toLowerCase()
            .includes(value) ||
          String(order.userId?.name || "")
            .toLowerCase()
            .includes(value) ||
          String(order.userId?.email || "")
            .toLowerCase()
            .includes(value)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
  }, [groupedOrders, filter, customDate, search]);

  // Statistics
  const statistics = useMemo(() => {
    const totalOrders = filteredOrders.length;

    const totalSales = filteredOrders.reduce(
      (total, order) =>
        total + Number(order.totalAmt || 0),
      0
    );

    const customers = new Set(
      filteredOrders
        .map((order) => order.userId?._id)
        .filter(Boolean)
    );

    const productsSold = filteredOrders.reduce(
      (total, order) =>
        total +
        order.products.reduce(
          (sum, product) =>
            sum + Number(product.quantity || 1),
          0
        ),
      0
    );

    return {
      totalOrders,
      totalSales,
      customers: customers.size,
      productsSold,
    };
  }, [filteredOrders]);

  // Date Formatting
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
      isArabic ? "ar-EG" : "en-EG",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // Time Formatting
  const formatTime = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleTimeString(
      isArabic ? "ar-EG" : "en-EG",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  // Currency Formatting
  const formatPrice = (price) => {
    return `${Number(price || 0).toLocaleString(
      isArabic ? "ar-EG" : "en-EG"
    )} ${t("orderAdmin.currency")}`;
  };

  // Clear Filters
  const clearFilters = () => {
    setFilter("all");
    setSearch("");
    setCustomDate({
      from: "",
      to: "",
    });
  };

  const filterOptions = [
    ["all", t("orderAdmin.all")],
    ["today", t("orderAdmin.today")],
    ["yesterday", t("orderAdmin.yesterday")],
    ["7days", t("orderAdmin.last7Days")],
    ["30days", t("orderAdmin.last30Days")],
    ["month", t("orderAdmin.thisMonth")],
    ["custom", t("orderAdmin.custom")],
  ];

  const statCards = [
    {
      title: t("orderAdmin.orders"),
      value: statistics.totalOrders,
      icon: FiShoppingBag,
      color: "text-emerald-600",
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
    },
    {
      title: t("orderAdmin.sales"),
      value: formatPrice(statistics.totalSales),
      icon: FiDollarSign,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-500/10",
    },
    {
      title: t("orderAdmin.customers"),
      value: statistics.customers,
      icon: FiUsers,
      color: "text-purple-600",
      bg: "bg-purple-50 dark:bg-purple-500/10",
    },
    {
      title: t("orderAdmin.productsSold"),
      value: statistics.productsSold,
      icon: FiPackage,
      color: "text-orange-600",
      bg: "bg-orange-50 dark:bg-orange-500/10",
    },
  ];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-50 p-3 dark:bg-slate-950 sm:p-5"
    >
      <div className="mx-auto w-full space-y-5">

        {/* HEADER */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-blue-400">
              <FiShoppingBag size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white sm:text-2xl">
                {t("orderAdmin.title")}
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {t("orderAdmin.description")}
                
              </p>
            </div>
          </div>

          <button
            onClick={fetchOrderData}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-cyan-600 dark:hover:bg-cyan-700 cursor-pointer"
          >
            <FiRefreshCw
              className={loading ? "animate-spin" : ""}
              size={17}
            />
            {t("orderAdmin.refresh")}
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {statCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                    {item.title}
                  </p>

                  <div
                    className={`flex dark:text-blue-700 h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                  >
                    <Icon size={18} />
                  </div>
                </div>

                <p className={`mt-3 dark:text-yellow-500 break-words text-xl font-bold ${item.color} sm:text-2xl`}>
                  {item.value} 
                </p>
              </div>
            );
          })}
        </div>

        {/* FILTERS */}
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <FiCalendar className="text-emerald-600 dark:text-cyan-600" size={19} />

            <h3 className="font-bold text-slate-800 dark:text-white">
              {t("orderAdmin.filterOrders")}
            </h3>
            
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-wrap gap-2">
                
                {filterOptions.map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setFilter(value)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${filter === value
                        ? "bg-emerald-600 dark:bg-cyan-600 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-500 cursor-pointer dark:hover:border-cyan-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-blue-400"
                      }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative w-full xl:max-w-xs">
                <FiSearch
                  className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isArabic ? "right-3" : "left-3"
                    }`}
                  size={18}
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("orderAdmin.searchPlaceholder")}
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 dark:focus:border-cyan-500 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800 ${isArabic ? "pr-10 pl-4" : "pl-10 pr-4"
                    }`}
                />
              </div>
            </div>

            {/* CUSTOM DATE */}
            {filter === "custom" && (
              <div className="grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t("orderAdmin.fromDate")} 
                    
                  </label>
                  <input
                    type="date"
                    value={customDate.from}
                    max={customDate.to || undefined}
                    onChange={(e) =>
                      setCustomDate((prev) => ({
                        ...prev,
                        from: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                

                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t("orderAdmin.toDate")}
                  </label>

                  <input
                    type="date"
                    value={customDate.to}
                    min={customDate.from || undefined}
                    onChange={(e) =>
                      setCustomDate((prev) => ({
                        ...prev,
                        to: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t("orderAdmin.showing")}{" "}
                <strong className="text-emerald-600 dark:text-emerald-400">
                  {filteredOrders.length}
                </strong>{" "}
                {t("orderAdmin.orders")}
              </p>

              {(filter !== "all" ||
                search ||
                customDate.from ||
                customDate.to) && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1.5 text-sm font-semibold text-red-500 transition hover:text-red-600"
                  >
                    <FiX size={16} />
                    {t("orderAdmin.clearFilters")}
                  </button>
                )}
            </div>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="rounded-2xl border border-slate-100 bg-white py-10 dark:border-slate-800 dark:bg-slate-900">
            <Loading />
          </div>
        )}

        {/* EMPTY */}
        {!loading && filteredOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
              <FiShoppingBag size={30} />
            </div>

            <h3 className="font-bold text-slate-700 dark:text-white">
              {t("orderAdmin.noOrders")}
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {t("orderAdmin.noOrdersDescription")}
            </p>

            {(filter !== "all" || search || customDate.from || customDate.to) && (
              <button
                onClick={clearFilters}
                className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                {t("orderAdmin.clearFilters")}
              </button>
            )}
          </div>
        )}

        {/* ORDERS */}
        {!loading &&
          filteredOrders.map((order) => (
            <div
              key={order.orderId}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              {/* ORDER HEADER */}
              <div className="flex flex-col gap-4 bg-slate-50 p-4 dark:bg-slate-800/70 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                      <FiHash size={17} />
                    </span>

                    <h3 className="break-all text-base font-bold text-slate-800 dark:text-white">
                      {t("orderAdmin.orderNumber")} #{order.orderId}
                    </h3>
                  </div>

                  <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <FiCalendar size={14} />
                    {formatDate(order.createdAt)}

                    <span>•</span>

                    <FiClock size={14} />
                    {formatTime(order.createdAt)}
                  </p>
                </div>

                <div className="sm:text-end">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t("orderAdmin.orderTotal")}
                  </p>

                  <p className="mt-1 text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    {formatPrice(order.totalAmt)}
                  </p>
                </div>
              </div>

              {/* CUSTOMER */}
              <div className="border-t border-slate-100 p-4 dark:border-slate-800 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                  <FiUser className="text-emerald-600" size={18} />

                  <h4 className="font-bold text-slate-800 dark:text-white">
                    {t("orderAdmin.customer")}
                  </h4>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="min-w-0">
                    <p className="mb-1 text-xs text-slate-400">
                      {t("orderAdmin.name")}
                    </p>

                    <p className="break-words text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {order.userId?.name || t("orderAdmin.unknown")}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 flex items-center gap-1 text-xs text-slate-400">
                      <FiMail size={13} />
                      {t("orderAdmin.email")}
                    </p>

                    <p className="break-all text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {order.userId?.email || "-"}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 flex items-center gap-1 text-xs text-slate-400">
                      <FiPhone size={13} />
                      {t("orderAdmin.mobile")}
                    </p>

                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {order.userId?.mobile || "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* PRODUCTS */}
              <div className="border-t border-slate-100 p-4 dark:border-slate-800 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FiPackage className="text-emerald-600" size={18} />

                    <h4 className="font-bold text-slate-800 dark:text-white">
                      {t("orderAdmin.products")}
                    </h4>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    {order.products.length} {t("orderAdmin.items")}
                  </span>
                </div>

                <div className="space-y-3">
                  {order.products.map((product, index) => (
                    <div
                      key={`${order.orderId}-${index}`}
                      className="flex min-w-0 gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60 sm:gap-4"
                    >
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white dark:border-slate-700 dark:bg-slate-900 sm:h-24 sm:w-24">
                        {product.image?.[0] ? (
                          <img
                            src={product.image[0]}
                            alt={product.name || t("orderAdmin.unknownProduct")}
                            className="h-full w-full object-contain p-1"
                          />
                        ) : (
                          <FiPackage
                            size={28}
                            className="text-slate-300"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h5 className="break-words text-sm font-bold text-slate-800 dark:text-white sm:text-base">
                          {product.name || t("orderAdmin.unknownProduct")}
                        </h5>

                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                          <span>
                            {t("orderAdmin.quantity")}:{" "}
                            <strong className="text-slate-800 dark:text-white">
                              {product.quantity}
                            </strong>
                          </span>

                          <span>
                            {t("orderAdmin.productTotal")}:{" "}
                            <strong className="text-emerald-600 dark:text-emerald-400">
                              {formatPrice(product.itemTotalAmt)}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* PAYMENT */}
              <div className="border-t border-slate-100 p-4 dark:border-slate-800 sm:p-5">
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300 sm:text-sm">
                    <FiCreditCard className="text-emerald-600" size={16} />

                    {t("orderAdmin.payment")}:

                    <strong className="break-all text-slate-800 dark:text-white">
                      {order.payment_status || "-"}
                    </strong>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300 sm:text-sm">
                    <FiPackage className="text-emerald-600" size={16} />

                    {t("orderAdmin.productsCount")}:

                    <strong className="text-slate-800 dark:text-white">
                      {order.products.length}
                    </strong>
                  </div>
                </div>
              </div>

              {/* DELIVERY */}
              {order.delivery_address && (
                <div className="border-t border-slate-100 p-4 dark:border-slate-800 sm:p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <FiMapPin className="text-emerald-600" size={18} />

                    <h4 className="font-bold text-slate-800 dark:text-white">
                      {t("orderAdmin.deliveryInformation")}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="mb-1 text-xs text-slate-400">
                        {t("orderAdmin.governorate")}
                      </p>

                      <p className="break-words font-semibold text-slate-700 dark:text-slate-200">
                        {order.delivery_address.state || "-"}
                      </p>
                    </div>

                    <div>
                      <p className="mb-1 text-xs text-slate-400">
                        {t("orderAdmin.city")}
                      </p>

                      <p className="break-words font-semibold text-slate-700 dark:text-slate-200">
                        {order.delivery_address.city || "-"}
                      </p>
                    </div>

                    <div>
                      <p className="mb-1 text-xs text-slate-400">
                        {t("orderAdmin.country")}
                      </p>

                      <p className="break-words font-semibold text-slate-700 dark:text-slate-200">
                        {order.delivery_address.country || "-"}
                      </p>
                    </div>

                    <div>
                      <p className="mb-1 text-xs text-slate-400">
                        {t("orderAdmin.pincode")}
                      </p>

                      <p className="break-words font-semibold text-slate-700 dark:text-slate-200">
                        {order.delivery_address.pincode || "-"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                    <p className="mb-1 text-xs text-slate-400">
                      {t("orderAdmin.address")}
                    </p>

                    <p className="break-words text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {order.delivery_address.address_line || "-"}
                    </p>
                  </div>

                  <div className="mt-3">
                    <p className="mb-1 text-xs text-slate-400">
                      {t("orderAdmin.deliveryMobile")}
                    </p>

                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {order.delivery_address.mobile || "-"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>
    </section>
  );
};

export default OrderAdmin;
