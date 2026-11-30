

import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import SummaryApi from "../components/Common/SummerCommon";
import Axios from "../utils/Axios.js";
import AxiosToastError from "../utils/AxiosToatsError";

const Product = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [productData, setProductData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchProductData = async () => {
    setLoading(true);

    try {
      const response = await Axios({
        ...SummaryApi.getProduct,
        data: {
          page,
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        setProductData(responseData.data || []);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [page]);

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen p-4 sm:p-6 bg-gray-50 dark:bg-neutral-950"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          {t("productPage.title")}
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {t("productPage.description")}
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : productData.length > 0 ? (
        <div className="text-gray-700 dark:text-gray-300">
          {t("productPage.productsLoaded", {
            count: productData.length,
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-500 dark:text-gray-400">
            {t("productPage.noProducts")}
          </p>
        </div>
      )}
    </div>
  );
};

export default Product;
