
// import React, { useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   HiOutlineUsers,
//   HiOutlineEye,
//   HiOutlineShoppingBag,
//   HiOutlineCurrencyDollar,
//   HiOutlineChartBar,
//   HiOutlineStar,
//   HiOutlineUserAdd,
//   HiOutlineRefresh,
// } from "react-icons/hi";

// const WebsiteStatistics = () => {
//   const { t, i18n } = useTranslation();
//   const isArabic = i18n.language?.startsWith("ar");

//   const [period, setPeriod] = useState("7days");

//   const statistics = [
//     {
//       title: isArabic ? "زوار الموقع" : "Website Visitors",
//       value: "0",
//       subtitle: isArabic ? "إجمالي الزوار" : "Total visitors",
//       icon: HiOutlineUsers,
//       color: "text-blue-500",
//       bg: "bg-blue-500/10",
//     },
//     {
//       title: isArabic ? "مشاهدات الصفحات" : "Page Views",
//       value: "0",
//       subtitle: isArabic ? "إجمالي المشاهدات" : "Total page views",
//       icon: HiOutlineEye,
//       color: "text-purple-500",
//       bg: "bg-purple-500/10",
//     },
//     {
//       title: isArabic ? "إجمالي الطلبات" : "Total Orders",
//       value: "0",
//       subtitle: isArabic ? "كل الطلبات" : "All orders",
//       icon: HiOutlineShoppingBag,
//       color: "text-orange-500",
//       bg: "bg-orange-500/10",
//     },
//     {
//       title: isArabic ? "إجمالي الإيرادات" : "Total Revenue",
//       value: "0 EGP",
//       subtitle: isArabic ? "إجمالي المبيعات" : "Total sales",
//       icon: HiOutlineCurrencyDollar,
//       color: "text-green-500",
//       bg: "bg-green-500/10",
//     },
//     {
//       title: isArabic ? "العملاء الجدد" : "New Customers",
//       value: "0",
//       subtitle: isArabic ? "حسابات جديدة" : "New accounts",
//       icon: HiOutlineUserAdd,
//       color: "text-cyan-500",
//       bg: "bg-cyan-500/10",
//     },
//     {
//       title: isArabic ? "تقييم العملاء" : "Customer Rating",
//       value: "—",
//       subtitle: isArabic ? "لا توجد تقييمات بعد" : "No reviews yet",
//       icon: HiOutlineStar,
//       color: "text-yellow-500",
//       bg: "bg-yellow-500/10",
//     },
//   ];

//   return (
//     <section
//       dir={isArabic ? "rtl" : "ltr"}
//       className="w-full space-y-6"
//     >
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
//             {isArabic ? "إحصائيات الموقع" : "Website Statistics"}
//           </h1>

//           <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//             {isArabic
//               ? "تابع أداء موقعك وحركة الزوار والمبيعات"
//               : "Monitor your website traffic, performance and sales"}
//           </p>
//         </div>

//         <button
//           onClick={() => window.location.reload()}
//           className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-neutral-700 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-neutral-700 transition"
//         >
//           <HiOutlineRefresh size={18} />
//           {isArabic ? "تحديث" : "Refresh"}
//         </button>
//       </div>

//       {/* Period Filter */}
//       <div className="flex flex-wrap gap-2">
//         {[
//           { value: "today", ar: "اليوم", en: "Today" },
//           { value: "7days", ar: "7 أيام", en: "7 Days" },
//           { value: "30days", ar: "30 يوم", en: "30 Days" },
//           { value: "year", ar: "السنة", en: "This Year" },
//         ].map((item) => (
//           <button
//             key={item.value}
//             onClick={() => setPeriod(item.value)}
//             className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
//               period === item.value
//                 ? "bg-green-600 text-white"
//                 : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-600"
//             }`}
//           >
//             {isArabic ? item.ar : item.en}
//           </button>
//         ))}
//       </div>

//       {/* Statistics Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//         {statistics.map((item, index) => {
//           const Icon = item.icon;

//           return (
//             <div
//               key={index}
//               className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
//             >
//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     {item.title}
//                   </p>

//                   <h2 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">
//                     {item.value}
//                   </h2>

//                   <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
//                     {item.subtitle}
//                   </p>
//                 </div>

//                 <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}>
//                   <Icon size={25} />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Visitors Chart Placeholder */}
//       <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
//         <div className="flex items-center gap-3 mb-5">
//           <HiOutlineChartBar className="text-green-600" size={24} />

//           <div>
//             <h2 className="font-bold text-gray-800 dark:text-white">
//               {isArabic ? "تحليل زيارات الموقع" : "Website Traffic"}
//             </h2>

//             <p className="text-xs text-gray-400 mt-1">
//               {isArabic
//                 ? "عدد الزوار ومشاهدات الصفحات"
//                 : "Visitors and page views"}
//             </p>
//           </div>
//         </div>

//         <div className="flex min-h-[220px] items-center justify-center rounded-xl border border-dashed border-gray-200 dark:border-neutral-600">
//           <div className="text-center">
//             <HiOutlineChartBar className="mx-auto text-gray-300 dark:text-gray-600" size={45} />

//             <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
//               {isArabic
//                 ? "سيتم عرض الرسم البياني بعد ربط بيانات الزيارات"
//                 : "Traffic chart will appear after connecting analytics data"}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* More Analytics */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//         <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
//           <h2 className="font-bold text-gray-800 dark:text-white mb-4">
//             {isArabic ? "مصادر الزيارات" : "Traffic Sources"}
//           </h2>

//           <p className="text-sm text-gray-400">
//             {isArabic
//               ? "سيتم تحليل مصادر دخول الزوار بعد ربط نظام التتبع"
//               : "Traffic sources will appear after tracking is connected"}
//           </p>
//         </div>

//         <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
//           <h2 className="font-bold text-gray-800 dark:text-white mb-4">
//             {isArabic ? "رضا العملاء" : "Customer Satisfaction"}
//           </h2>

//           <p className="text-sm text-gray-400">
//             {isArabic
//               ? "سيتم عرض تقييمات العملاء بعد إنشاء نظام التقييم"
//               : "Customer ratings will appear after the review system is created"}
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WebsiteStatistics;






import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  HiOutlineUsers,
  HiOutlineEye,
  HiOutlineShoppingBag,
  HiOutlineCurrencyDollar,
  HiOutlineChartBar,
  HiOutlineUserAdd,
  HiOutlineRefresh,
  HiOutlineCube,
  HiOutlineExclamationCircle,
} from "react-icons/hi";

import Axios from "../utils/Axios";

const WebsiteStatistics = () => {
  const { i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [period, setPeriod] = useState("7days");
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const text = {
    title: isArabic ? "إحصائيات الموقع" : "Website Statistics",
    description: isArabic
      ? "تابع أداء موقعك وحركة الزوار والمبيعات"
      : "Monitor your website traffic, performance and sales",
    refresh: isArabic ? "تحديث" : "Refresh",
    today: isArabic ? "اليوم" : "Today",
    sevenDays: isArabic ? "7 أيام" : "7 Days",
    thirtyDays: isArabic ? "30 يوم" : "30 Days",
    year: isArabic ? "آخر 365 يوم" : "Last 365 Days",
    visitors: isArabic ? "الزوار الفريدون" : "Unique Visitors",
    pageViews: isArabic ? "مشاهدات الصفحات" : "Page Views",
    orders: isArabic ? "إجمالي الطلبات" : "Total Orders",
    revenue: isArabic ? "الإيرادات المدفوعة" : "Paid Revenue",
    customers: isArabic ? "العملاء الجدد" : "New Customers",
    productsSold: isArabic ? "المنتجات المطلوبة" : "Products Ordered",
    traffic: isArabic ? "تحليل زيارات الموقع" : "Website Traffic",
    trafficDescription: isArabic
      ? "مقارنة الزوار ومشاهدات الصفحات"
      : "Visitors compared with page views",
    topProducts: isArabic ? "أكثر المنتجات طلبًا" : "Top Ordered Products",
    productName: isArabic ? "المنتج" : "Product",
    quantity: isArabic ? "الكمية المطلوبة" : "Quantity Ordered",
    noProducts: isArabic
      ? "لا توجد طلبات منتجات في هذه الفترة"
      : "No product orders in this period",
    cod: isArabic
      ? "طلبات الدفع عند الاستلام"
      : "Cash on Delivery Orders",
    codValue: isArabic
      ? "قيمة طلبات الدفع عند الاستلام"
      : "Cash on Delivery Value",
    satisfaction: isArabic ? "رضا العملاء" : "Customer Satisfaction",
    noReviews: isArabic
      ? "لا توجد تقييمات عملاء حتى الآن. يلزم إنشاء نظام تقييم حقيقي."
      : "No customer reviews yet. A real review system is needed.",
    loading: isArabic
      ? "جاري تحميل الإحصائيات..."
      : "Loading statistics...",
    error: isArabic
      ? "حدث خطأ أثناء تحميل الإحصائيات"
      : "Failed to load statistics",
    retry: isArabic ? "حاول مرة أخرى" : "Try Again",
    visitorsLegend: isArabic ? "الزوار" : "Visitors",
    viewsLegend: isArabic ? "مشاهدات الصفحات" : "Page Views",
    noTraffic: isArabic
      ? "لا توجد زيارات مسجلة في هذه الفترة"
      : "No visits recorded during this period",
    egp: "EGP",
  };

  const fetchStatistics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await Axios.get("/api/analytics/overview", {
        params: { period },
      });

      if (response.data?.success) {
        setStatistics(response.data.data);
      } else {
        throw new Error(response.data?.message || "Request failed");
      }
    } catch (err) {
      console.error("Statistics error:", err);

      setError(
        err.response?.data?.message ||
          text.error
      );
    } finally {
      setLoading(false);
    }
  }, [period, refreshKey]);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  const overview = statistics?.overview;

  const formatNumber = (value) => {
    return new Intl.NumberFormat("en-US").format(Number(value || 0));
  };

  const formatMoney = (value) => {
    return `${formatNumber(value)} ${text.egp}`;
  };

  const cards = [
    {
      title: text.visitors,
      value: formatNumber(overview?.uniqueVisitors),
      subtitle: isArabic ? "عدد الزوار المختلفين" : "Distinct visitors",
      icon: HiOutlineUsers,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: text.pageViews,
      value: formatNumber(overview?.pageViews),
      subtitle: isArabic ? "إجمالي مشاهدات الصفحات" : "Total page views",
      icon: HiOutlineEye,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      title: text.orders,
      value: formatNumber(overview?.totalOrders),
      subtitle: isArabic ? "الطلبات المسجلة" : "Recorded orders",
      icon: HiOutlineShoppingBag,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      title: text.revenue,
      value: formatMoney(overview?.totalRevenue),
      subtitle: isArabic
        ? "الطلبات المدفوعة إلكترونيًا"
        : "Electronically paid orders",
      icon: HiOutlineCurrencyDollar,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: text.customers,
      value: formatNumber(overview?.newCustomers),
      subtitle: isArabic ? "حسابات تم إنشاؤها" : "New accounts created",
      icon: HiOutlineUserAdd,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
    },
    {
      title: text.productsSold,
      value: formatNumber(overview?.productsSold),
      subtitle: isArabic ? "إجمالي الكميات المطلوبة" : "Total ordered quantities",
      icon: HiOutlineCube,
      color: "text-pink-500",
      bg: "bg-pink-500/10",
    },
  ];

  const chartData = statistics?.chart || [];

  const maxChartValue = Math.max(
    1,
    ...chartData.flatMap((item) => [
      Number(item.visitors || 0),
      Number(item.pageViews || 0),
    ])
  );

  const formatDate = (date) => {
    const parsedDate = new Date(`${date}T00:00:00`);

    return parsedDate.toLocaleDateString(
      isArabic ? "ar-EG" : "en-GB",
      {
        day: "numeric",
        month: "short",
      }
    );
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            {text.title}
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {text.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRefreshKey((prev) => prev + 1)}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-700"
        >
          <HiOutlineRefresh
            size={18}
            className={loading ? "animate-spin" : ""}
          />
          {text.refresh}
        </button>
      </div>

      {/* Period Filter */}
      <div className="flex flex-wrap gap-2">
        {[
          { value: "today", label: text.today },
          { value: "7days", label: text.sevenDays },
          { value: "30days", label: text.thirtyDays },
          { value: "year", label: text.year },
        ].map((item) => (
          <button
            type="button"
            key={item.value}
            onClick={() => setPeriod(item.value)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              period === item.value
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-600"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/20 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
            <HiOutlineExclamationCircle size={20} />
            {error}
          </div>

          <button
            type="button"
            onClick={() => setRefreshKey((prev) => prev + 1)}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            {text.retry}
          </button>
        </div>
      )}

      {/* Loading */}
      {loading && !statistics && (
        <div className="flex min-h-[250px] items-center justify-center rounded-2xl border border-gray-100 bg-white dark:border-neutral-700 dark:bg-neutral-800">
          <div className="text-center">
            <HiOutlineRefresh className="mx-auto animate-spin text-green-600" size={32} />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              {text.loading}
            </p>
          </div>
        </div>
      )}

      {/* Statistics */}
      {statistics && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.title}
                      </p>

                      <h2 className="mt-2 break-words text-2xl font-bold text-gray-800 dark:text-white">
                        {item.value}
                      </h2>

                      <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                        {item.subtitle}
                      </p>
                    </div>

                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                    >
                      <Icon size={25} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Traffic Chart */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
            <div className="mb-5 flex items-center gap-3">
              <HiOutlineChartBar className="text-green-600" size={25} />

              <div>
                <h2 className="font-bold text-gray-800 dark:text-white">
                  {text.traffic}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  {text.trafficDescription}
                </p>
              </div>
            </div>

            <div className="mb-5 flex flex-wrap gap-5 text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-green-500" />
                {text.visitorsLegend}
              </div>

              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-blue-500" />
                {text.viewsLegend}
              </div>
            </div>

            {chartData.length > 0 ? (
              <div className="overflow-x-auto pb-3">
                <div
                  className="flex min-h-[230px] items-end gap-3 border-b border-gray-200 px-2 dark:border-neutral-700"
                  style={{
                    minWidth: `${Math.max(chartData.length * 42, 100)}px`,
                  }}
                >
                  {chartData.map((item) => {
                    const visitors = Number(item.visitors || 0);
                    const views = Number(item.pageViews || 0);

                    const visitorHeight = Math.max(
                      visitors > 0 ? 3 : 0,
                      (visitors / maxChartValue) * 155
                    );

                    const viewsHeight = Math.max(
                      views > 0 ? 3 : 0,
                      (views / maxChartValue) * 155
                    );

                    return (
                      <div
                        key={item.date}
                        className="flex min-w-[30px] flex-1 flex-col items-center justify-end"
                      >
                        <div className="mb-2 flex h-[165px] w-full items-end justify-center gap-1">
                          <div
                            title={`${text.visitorsLegend}: ${visitors}`}
                            className="w-3 rounded-t-md bg-green-500 transition-all"
                            style={{ height: `${visitorHeight}px` }}
                          />

                          <div
                            title={`${text.viewsLegend}: ${views}`}
                            className="w-3 rounded-t-md bg-blue-500 transition-all"
                            style={{ height: `${viewsHeight}px` }}
                          />
                        </div>

                        <span className="mb-2 whitespace-nowrap text-[10px] text-gray-500 dark:text-gray-400">
                          {formatDate(item.date)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex min-h-[180px] items-center justify-center text-center text-sm text-gray-400">
                {text.noTraffic}
              </div>
            )}
          </div>

          {/* Orders and Products */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Top Products */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
              <h2 className="mb-5 font-bold text-gray-800 dark:text-white">
                {text.topProducts}
              </h2>

              {statistics.topProducts?.length > 0 ? (
                <div className="space-y-4">
                  {statistics.topProducts.map((product, index) => (
                    <div
                      key={product.productId || index}
                      className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0 dark:border-neutral-700"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-sm font-bold text-green-600">
                          {index + 1}
                        </span>

                        <p className="truncate text-sm font-medium text-gray-700 dark:text-gray-200">
                          {product.name}
                        </p>
                      </div>

                      <span className="shrink-0 text-sm font-bold text-green-600">
                        {formatNumber(product.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400">
                  {text.noProducts}
                </p>
              )}
            </div>

            {/* Cash on Delivery */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
              <h2 className="mb-5 font-bold text-gray-800 dark:text-white">
                {text.cod}
              </h2>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {text.cod}
                  </p>

                  <p className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">
                    {formatNumber(overview.cashOnDeliveryOrders)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {text.codValue}
                  </p>

                  <p className="mt-2 text-xl font-bold text-orange-500">
                    {formatMoney(overview.cashOnDeliveryValue)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Satisfaction */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
            <h2 className="mb-3 font-bold text-gray-800 dark:text-white">
              {text.satisfaction}
            </h2>

            <p className="text-sm text-gray-400 dark:text-gray-500">
              {text.noReviews}
            </p>
          </div>
        </>
      )}
    </section>
  );
};

export default WebsiteStatistics;
