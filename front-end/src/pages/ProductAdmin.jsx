import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import SummaryApi from "../components/Common/SummerCommon";
import Axios from "../utils/Axios";
import AxiosToastError from "../utils/AxiosToatsError";
import Loading from "../components/Loading";
import ProductCardAdmin from "../components/ProductCardAdmin";
import { IoIosSearch } from "react-icons/io";
import {
  FiPackage,
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

const ProductAdmin = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [productData, setProductData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalpageCount, setTotalPageCount] = useState(1);
  const [search, setSearch] = useState("");

  const fetchProductData = async () => {
    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.getProduct,
        data: {
          page,
          limit: 12,
          search,
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        setTotalPageCount(responseData.totalNoPage || 1);
        setProductData(responseData.data || []);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch products when the page or search term changes.
  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchProductData();
    }, search ? 300 : 0);

    return () => clearTimeout(timeout);
  }, [page, search]);

  const handleNext = () => {
    if (page < totalpageCount) {
      setPage((previous) => previous + 1);
    }
  };

  const handlePrevious = () => {
    if (page > 1) {
      setPage((previous) => previous - 1);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const clearSearch = () => {
    setSearch("");
    setPage(1);
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen space-y-5 bg-gray-50 p-3 text-gray-800 transition-colors duration-300 sm:p-5 dark:bg-neutral-950 dark:text-gray-100"
    >
      {/* Page Header */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FiPackage size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                {t("productAdmin.title")}
                
              </h1>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {t("productAdmin.description")}
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="w-full lg:max-w-md">
            <div className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition-all focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-500/10 dark:border-neutral-700 dark:bg-neutral-800 dark:focus-within:border-blue-500 dark:focus-within:bg-neutral-800 dark:focus-within:ring-blue-500/10">
              <IoIosSearch
                size={22}
                className="shrink-0 text-gray-400 transition-colors group-focus-within:text-green-600 dark:group-focus-within:text-blue-400"
              />

              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder={t("productAdmin.searchPlaceholder")}
                className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-white"
              />

              {search && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label={t("productAdmin.clearSearch")}
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-200 hover:text-red-500 dark:hover:bg-neutral-700"
                >
                  <FiX size={17} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Header Bottom */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50/70 px-5 py-3 dark:border-neutral-800 dark:bg-neutral-800/30 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="h-2 w-2 rounded-full bg-green-500 dark:bg-blue-500" />
            {search
              ? t("productAdmin.searchResults")
              : t("productAdmin.allProducts")}
          </div>
          

          <span className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
            {t("productAdmin.productsOnPage", {
              count: productData.length,
            })}
            
          </span>
        </div>
      </div>

      {/* Products Section */}
      <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">
              {t("productAdmin.products")}
            </h2>
            
            <p className="mt-1 text-xs text-gray-400">
              {t("productAdmin.productsDescription")}
              
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
            <FiPackage size={18} />
            
          </div>
        </div>

        {loading && (
          <div className="flex min-h-40 items-center justify-center">
            <Loading />
          </div>
        )}

        {!loading && productData.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {productData.map((product) => (
              <ProductCardAdmin
                data={product}
                fetchProductData={fetchProductData}
                key={product._id}
              />
            ))}
          </div>
        )}

        {!loading && productData.length === 0 && (
          <div className="flex min-h-64 flex-col items-center justify-center px-4 py-10 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-neutral-800 dark:text-gray-500">
              {search ? (
                <IoIosSearch size={30} />
              ) : (
                <FiPackage size={30} />
              )}
            </div>

            <h3 className="font-bold text-gray-800 dark:text-white">
              {search
                ? t("productAdmin.noSearchResults")
                : t("productAdmin.noProducts")}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-400">
              {search
                ? t("productAdmin.noSearchResultsDescription")
                : t("productAdmin.noProductsDescription")}
            </p>

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                className="mt-4 cursor-pointer rounded-xl bg-green-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                {t("productAdmin.clearSearch")}
              </button>
            )}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-5 dark:border-neutral-800 sm:flex-row">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {t("productAdmin.pageInfo", {
              page,
              total: totalpageCount,
            })}
          </p>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={page <= 1 || loading}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition-all hover:border-green-500 hover:bg-green-50 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-transparent disabled:hover:text-gray-600 dark:border-neutral-700 dark:text-gray-300 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400 dark:disabled:hover:border-neutral-700 dark:disabled:hover:bg-transparent sm:flex-none"
            >
              {isArabic ? (
                <FiChevronRight size={18} />
              ) : (
                <FiChevronLeft size={18} />
              )}
              {t("productAdmin.previous")}
            </button>

            <div className="flex min-w-20 items-center justify-center rounded-xl bg-green-50 px-4 py-2.5 text-sm font-bold text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
              <span>{page}</span>
              <span className="mx-1.5 text-gray-400">/</span>
              <span>{totalpageCount}</span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={page >= totalpageCount || loading}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition-all hover:border-green-500 hover:bg-green-50 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-transparent disabled:hover:text-gray-600 dark:border-neutral-700 dark:text-gray-300 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400 dark:disabled:hover:border-neutral-700 dark:disabled:hover:bg-transparent sm:flex-none"
            >
              {t("productAdmin.next")}
              {isArabic ? (
                <FiChevronLeft size={18} />
              ) : (
                <FiChevronRight size={18} />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductAdmin;
