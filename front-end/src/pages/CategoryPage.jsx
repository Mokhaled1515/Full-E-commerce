



import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

import UploadCategoryModel from "../components/UploadCategoryModel";
import Loading from "../components/Loading";
import NoData from "../components/NoData";
import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import EditCategory from "../components/EditCategory";
import ConfirmBox from "../components/ConfirmBox";
import AxiosToastError from "../utils/AxiosToatsError";

import {
  FiPlus,
  FiGrid,
  FiEdit2,
  FiTrash2,
  FiLayers,
} from "react-icons/fi";

const CategoryPage = ({ fetchCategory }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [openUploadCategory, setOpenUploadCategory] = useState(false);
  const [loading, setLoading] = useState(false);
  const [categorydata, setcategoryData] = useState([]);
  const [openEdit, setopenEdit] = useState(false);

  const [editData, seteditData] = useState({
    name: "",
    image: "",
  });

  const [openConfirmBoxDelete, setopenConfirmBoxDelete] = useState(false);
  const [deleteCategory, setdeleteCategory] = useState({
    _id: "",
  });

  const allCategory = useSelector(
    (state) => state.product.allCategory
  );

  useEffect(() => {
    setcategoryData(allCategory || []);
  }, [allCategory]);

  // Get localized category name
  const getCategoryName = (category) => {
    if (isArabic) {
      return category?.nameAr || category?.name || "";
    }

    return category?.nameEn || category?.name || "";
  };

  // Add Category
  const handleAddCategory = (newCategory) => {
    if (!newCategory) return;

    setcategoryData((prev) => {
      const exists = prev.some(
        (category) => category._id === newCategory._id
      );

      if (exists) return prev;

      return [...prev, newCategory];
    });
  };

  // Delete Category
  const handleDeleteCategory = async () => {
    if (!deleteCategory?._id) return;

    setLoading(true);

    try {
      const deletedCategoryId = deleteCategory._id;

      const response = await Axios({
        ...SummaryApi.deleteCategory,
        data: {
          _id: deletedCategoryId,
        },
      });

      const responseData = response?.data;

      if (responseData?.success || responseData?.succuss) {
        toast.success(
          responseData.message || t("categoryPage.deleteSuccess")
        );

        // Remove category immediately from UI
        setcategoryData((prev) =>
          prev.filter(
            (category) => category._id !== deletedCategoryId
          )
        );

        // Close confirmation modal
        setopenConfirmBoxDelete(false);

        // Clear selected category
        setdeleteCategory({ _id: "" });

        // Refresh categories from server
        if (fetchCategory) {
          await fetchCategory();
        }
      } else {
        toast.error(
          responseData?.message || t("categoryPage.deleteError")
        );
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full min-h-full p-3 sm:p-5 lg:p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-100 dark:bg-blue-900/40">
              <FiGrid className="text-green-600 dark:text-blue-400 text-xl" />
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
              {t("categoryPage.title")}
            </h1>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("categoryPage.description")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpenUploadCategory(true)}
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          <FiPlus size={19} />
          {t("categoryPage.addCategory")}
        </button>
      </div>

      {/* Category Count */}
      <div className="flex items-center gap-3 mb-6 p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm w-full sm:w-fit min-w-[190px]">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-green-100 dark:bg-blue-900/40">
          <FiLayers className="text-green-600 dark:text-blue-400 text-xl" />
        </div>

        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            {t("categoryPage.totalCategories")}
          </p>

          <p className="text-xl font-bold text-gray-800 dark:text-white tabular-nums">
            {categorydata.length}
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      {!categorydata.length && !loading ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 sm:p-8">
          <NoData />
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4 sm:gap-5">
          {categorydata.map((category) => (
            <div
              key={category._id}
              className="group min-w-0 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full aspect-square bg-gray-50 dark:bg-gray-800 p-4 sm:p-5 overflow-hidden">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={getCategoryName(category)}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FiGrid className="text-gray-300 dark:text-gray-600 text-6xl" />
                  </div>
                )}
              </div>

              {/* Category Info */}
              <div className="p-3 sm:p-4">
                <h3
                  className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base text-center truncate mb-4"
                  title={getCategoryName(category)}
                >
                  {getCategoryName(category)}
                </h3>

                {/* Actions */}
                <div className="flex flex-col min-[400px]:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setopenEdit(true);
                      seteditData(category);
                    }}
                    className="w-full min-[400px]:flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-green-50 hover:bg-green-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-green-700 dark:text-blue-400 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <FiEdit2 size={14} className="shrink-0" />
                    {t("categoryPage.edit")}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setdeleteCategory(category);
                      setopenConfirmBoxDelete(true);
                    }}
                    disabled={loading}
                    className="w-full min-[400px]:flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-red-50 hover:bg-red-100 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FiTrash2 size={15} className="shrink-0" />
                    {t("categoryPage.delete")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Loading */}
      {loading && <Loading />}

      {/* Upload Modal */}
      {openUploadCategory && (
        <UploadCategoryModel
          fetchData={fetchCategory}
          onCategoryAdded={handleAddCategory}
          close={() => setOpenUploadCategory(false)}
        />
      )}

      {/* Edit Modal */}
      {openEdit && (
        <EditCategory
          data={editData}
          close={() => setopenEdit(false)}
          fetchData={fetchCategory}
        />
      )}

      {/* Delete Confirmation */}
      {openConfirmBoxDelete && (
        <ConfirmBox
          close={() => setopenConfirmBoxDelete(false)}
          cancel={() => setopenConfirmBoxDelete(false)}
          confirm={handleDeleteCategory}
        />
      )}
    </section>
  );
};

export default CategoryPage;
