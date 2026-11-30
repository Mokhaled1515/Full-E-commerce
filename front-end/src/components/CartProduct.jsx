

import React from "react";
import { Link } from "react-router-dom";
import { FiTag, FiCalendar } from "react-icons/fi";
import { DisplayPriceInRupees } from "../utils/DisplayPriceInRupees";
import { validURLConvert } from "../utils/ValidUrlConverter";
import { pricewithDiscount } from "../utils/PriceWithDiscount";
import AddToCartButton from "./AddToCartButton";
import { formatProductDate } from "../utils/FormatDate";
import { useTranslation } from "react-i18next";

const CartProduct = ({ data }) => {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  const url = `/product/${validURLConvert(data.name)}-${data._id}`;

  const discountedPrice = pricewithDiscount(
    data.price,
    data.discount
  );

  return (
    <Link
      to={url}
      dir={isArabic ? "rtl" : "ltr"}
      className="
        group relative
        block h-full
        w-[190px] min-w-[190px]
        overflow-hidden
        rounded-2xl
        border border-gray-200
        bg-white p-3
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-green-300
        hover:shadow-lg
        sm:w-[220px] sm:min-w-[220px]
        lg:w-[260px] lg:min-w-[260px]
        dark:border-gray-700
        dark:bg-neutral-800
        dark:hover:border-blue-700
      "
    >
      {/* Product Image */}
      <div
        className="
          relative flex h-32 w-full
          items-center justify-center
          overflow-hidden
          rounded-xl
          bg-gray-50 p-2
          dark:bg-neutral-900/60
          sm:h-36
        "
      >
        <img
          src={data.image?.[0]}
          alt={data.name}
          loading="lazy"
          className="
            h-full w-full
            object-contain
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {data.discount > 0 && (
          <span
            className={`
              absolute top-2
              flex items-center gap-1
              rounded-full
              bg-red-500
              px-2 py-1
              text-[10px] font-bold
              text-white shadow-sm
              ${isArabic ? "right-2" : "left-2"}
            `}
          >
            <FiTag size={11} />
            {data.discount}% {t("cartProduct.off")}
          </span>
        )}

        {data.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45 backdrop-blur-[2px]">
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-red-600">
              {t("cartProduct.outOfStock")}
            </span>
          </div>
        )}
      </div>

      {/* Product Date */}
      <div className="mt-3 flex min-w-0 items-center">
        <span
          className="
            inline-flex max-w-full
            items-center gap-1.5
            rounded-lg
            bg-green-50
            px-2 py-1.5
            text-[10px]
            font-medium
            text-green-700
            dark:bg-blue-500/10
            dark:text-blue-400
          "
        >
          <FiCalendar size={12} className="shrink-0" />

          <span className="truncate">
            {formatProductDate(data.createdAt)}
          </span>
        </span>
      </div>

      {/* Product Name */}
      <div className="mt-3 min-w-0 px-1">
        <h3
          className="
            line-clamp-2
            break-words
            text-start
            text-sm
            font-semibold
            leading-5
            text-gray-800
            transition-colors
            group-hover:text-green-600
            dark:text-gray-100
            dark:group-hover:text-blue-400
          "
        >
          {data.name}
        </h3>
      </div>

      {/* Product Unit */}
      <div className="mt-2 min-w-0 px-1">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {data.unit}
        </span>
      </div>

      {/* Price + Cart Action */}
      <div
        className="
          mt-3 flex min-w-0 w-full
          items-center justify-between
          gap-2
          border-t border-gray-100
          pt-3
          dark:border-gray-700
        "
      >
        <div className="min-w-0 flex-1 text-start">
          <p className="truncate text-sm font-bold text-gray-900 dark:text-white">
            {DisplayPriceInRupees(discountedPrice)}
          </p>

          {data.discount > 0 && (
            <p className="mt-0.5 text-[10px] text-gray-400 dark:text-gray-500">
              {t("cartProduct.specialPrice")}
            </p>
          )}
        </div>

        <div
          className="shrink-0"
          onClick={(e) => e.preventDefault()}
        >
          {data.stock === 0 ? (
            <span className="whitespace-nowrap text-[10px] font-semibold text-red-500">
              {t("cartProduct.unavailable")}
            </span>
          ) : (
            <AddToCartButton data={data} />
          )}
        </div>
      </div>
    </Link>
  );
};

export default CartProduct;
