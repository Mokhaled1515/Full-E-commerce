

import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

import Axios from "../utils/Axios";
import SummaryApi from "./Common/SummerCommon";
import AxiosToatsError from "../utils/AxiosToatsError";
import CardLoading from "./CardLoading";
import CartProduct from "./CartProduct";
import { validURLConvert } from "../utils/ValidUrlConverter";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const CategoryWiseProductDisplay = ({ id, name }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const containerRef = useRef();

  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  const subCategoryData = useSelector(
    (state) => state.product.allSubCategory
  );

  const loadingPlaceholderCount = 6;

  useEffect(() => {
    const fetchCategoryWiseProduct = async () => {
      try {
        setLoading(true);

        const response = await Axios({
          ...SummaryApi.getProductByCategory,
          data: { id },
        });

        const { data: responseData } = response;

        if (responseData.success || responseData.succuss) {
          setData(responseData.data || []);
        }
      } catch (error) {
        AxiosToatsError(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCategoryWiseProduct();
    }
  }, [id]);

  // Scroll Products
  const handleScrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: isArabic ? -250 : 250,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: isArabic ? 250 : -250,
        behavior: "smooth",
      });
    }
  };

  // Generate Category URL
  const generateRedirectURL = () => {
    const subcategory = subCategoryData.find((sub) =>
      sub.category.some((c) => c._id === id)
    );

    const categorySlug = validURLConvert(name);
    const subcategorySlug = validURLConvert(
      subcategory?.name || "default"
    );

    const subcategoryId = subcategory?._id;

    return `/${categorySlug}-${id}/${subcategorySlug}-${subcategoryId}`;
  };

  // See All Handler
  const handleSeeAll = (e) => {
    if (loading) {
      e.preventDefault();
      return;
    }

    if (data.length === 0) {
      e.preventDefault();
      toast.error(
        t("home.productsNotAdded")
      );
      return;
    }

    const subcategory = subCategoryData.find((sub) =>
      sub.category.some((c) => c._id === id)
    );

    if (!subcategory) {
      e.preventDefault();
      toast.error(
        t("home.productsNotAdded")
      );
      return;
    }
  };

  return (
    <section
      className="w-full py-2 sm:py-3"
      dir={isArabic ? "rtl" : "ltr"}
    >

      {/* Section Header */}
      <div className="container mx-auto px-3 sm:px-4 mb-3 sm:mb-4">
        <div className="flex items-center justify-between gap-3">

          <div className="flex items-center gap-3 min-w-0">
            <div className="w-1 h-8 sm:h-9 rounded-full bg-green-600 dark:bg-blue-500 shrink-0" />

            <div className="min-w-0">
              <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800 dark:text-white truncate">
                {name}
              </h3>

              <p className="text-[11px] sm:text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                {t("home.exploreProducts")}
              </p>
            </div>
          </div>

          <Link
            onClick={handleSeeAll}
            to={generateRedirectURL()}
            className="shrink-0 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-green-700 hover:text-green-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
          >
            {t("home.seeAll")}

            {isArabic ? (
              <FaAngleLeft size={13} />
            ) : (
              <FaAngleRight size={13} />
            )}
          </Link>
        </div>
      </div>

      {/* Products Slider */}
      <div className="relative flex items-center group">

        <div
          className="flex gap-3 sm:gap-4 md:gap-5 container mx-auto px-3 sm:px-4 overflow-x-auto scrollbar-none scroll-smooth pb-3"
          ref={containerRef}
        >
          {loading
            ? Array.from({ length: loadingPlaceholderCount }).map(
                (_, index) => (
                  <CardLoading key={`loading-${index}`} />
                )
              )
            : data.map((p, index) => (
                <CartProduct
                  key={`product-${p._id}-${index}`}
                  data={p}
                />
              ))}
        </div>

        {/* Slider Navigation */}
        <div className="hidden lg:flex absolute inset-x-0 justify-between items-center px-2 pointer-events-none">

          <button
            type="button"
            onClick={handleScrollLeft}
            aria-label={t("home.scrollProductsLeft")}
            className="pointer-events-auto z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-neutral-800 text-gray-700 dark:text-white shadow-lg border border-gray-100 dark:border-neutral-700 hover:bg-green-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-200 hover:scale-105"
          >
            {isArabic ? (
              <FaAngleRight size={17} />
            ) : (
              <FaAngleLeft size={17} />
            )}
          </button>

          <button
            type="button"
            onClick={handleScrollRight}
            aria-label={t("home.scrollProductsRight")}
            className="pointer-events-auto z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-neutral-800 text-gray-700 dark:text-white shadow-lg border border-gray-100 dark:border-neutral-700 hover:bg-green-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-200 hover:scale-105"
          >
            {isArabic ? (
              <FaAngleLeft size={17} />
            ) : (
              <FaAngleRight size={17} />
            )}
          </button>

        </div>
      </div>
    </section>
  );
};

export default CategoryWiseProductDisplay;
