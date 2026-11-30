
import React from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { FiPackage, FiShoppingBag } from "react-icons/fi";
import NoData from "../components/NoData";

const MyOrders = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const orders = useSelector((state) => state.orders.order) || [];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen space-y-5 bg-gray-50 p-3 transition-colors duration-300 sm:p-5 dark:bg-neutral-950"
    >
      {/* Header */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-center gap-4 p-5 sm:p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
            <FiShoppingBag size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
              {t("myOrders.title")}
            </h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t("myOrders.description")}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-5 py-3 dark:border-neutral-800 dark:bg-neutral-800/30 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="h-2 w-2 rounded-full bg-green-500 dark:bg-blue-500" />
            {t("myOrders.allOrders")}
          </div>

          <span className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
            {t("myOrders.ordersCount", { count: orders.length })}
          </span>
        </div>
      </div>

      {/* Orders */}
      {orders.length === 0 ? (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white py-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <NoData />
        </div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order, index) => {
            const product = order?.product_details || {};
            const productImage = product?.image?.[0];

            return (
              <article
                key={order._id || `${order.orderId}-${index}`}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:border-green-200 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-500/30"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/70 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-800/30 sm:px-5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <FiPackage size={17} />
                    </div>

                    <div>
                      <p className="text-[11px] text-gray-400">
                        {t("myOrders.orderNumber")}
                      </p>

                      <p className="text-sm font-bold text-gray-800 dark:text-white">
                        {order?.orderId || "—"}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
                    {t("myOrders.orderItem", { number: index + 1 })}
                  </span>
                </div>

                {/* Product Details */}
                <div className="flex items-center gap-4 p-4 sm:p-5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-1 dark:border-neutral-700 dark:bg-neutral-800 sm:h-24 sm:w-24">
                    {productImage ? (
                      <img
                        src={productImage}
                        alt={product.name || t("myOrders.productImage")}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <FiPackage
                        size={30}
                        className="text-gray-300 dark:text-neutral-600"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-xs font-medium text-gray-400">
                      {t("myOrders.productName")}
                    </p>

                    <h2 className="line-clamp-2 text-sm font-bold text-gray-800 dark:text-white sm:text-base">
                      {product.name || t("myOrders.unknownProduct")}
                    </h2>

                    <p className="mt-2 text-xs text-gray-400">
                      {t("myOrders.orderNumber")}: {order?.orderId || "—"}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default MyOrders;
