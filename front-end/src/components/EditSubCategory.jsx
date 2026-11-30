
import React, { useState } from "react";
import {
  IoCloseSharp,
  IoCloudUploadOutline,
} from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { HiOutlinePhotograph } from "react-icons/hi";
import { FaSpinner } from "react-icons/fa";
import { FiLayers, FiTag } from "react-icons/fi";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import uploadImage from "../utils/UploadImage";
import Axios from "../utils/Axios";
import SummaryApi from "./Common/SummerCommon";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToatsError";

const EditSubCategory = ({ close, data, fetchData }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [subcategoryData, setsubcategoryData] = useState({
    _id: data._id,
    name: data.name || "",
    image: data.image || "",
    category: data.category || [],
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const allCategory = useSelector(
    (state) => state.product.allCategory
  );

  const getCategoryName = (category) => {
    if (isArabic) {
      return category?.nameAr || category?.name || "";
    }

    return category?.nameEn || category?.name || "";
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setsubcategoryData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload image
  const handleUploadSubcategoryImage = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);

      const response = await uploadImage(file);
      const imageUrl = response?.data?.data?.url;

      if (!imageUrl) {
        toast.error(t("editSubCategory.imageUploadError"));
        return;
      }

      setsubcategoryData((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      toast.success(t("editSubCategory.imageUploadSuccess"));
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Add category
  const handleAddCategory = (e) => {
    const categoryId = e.target.value;

    if (!categoryId) return;

    const categoryDetails = allCategory?.find(
      (item) => item._id === categoryId
    );

    if (!categoryDetails) return;

    const alreadyExists = subcategoryData.category.some(
      (item) => item._id === categoryId
    );

    if (alreadyExists) {
      toast.error(t("editSubCategory.categoryAlreadySelected"));
      e.target.value = "";
      return;
    }

    setsubcategoryData((prev) => ({
      ...prev,
      category: [...prev.category, categoryDetails],
    }));

    e.target.value = "";
  };

  // Remove category
  const handleRemoveCategorySelected = (categoryId) => {
    setsubcategoryData((prev) => ({
      ...prev,
      category: prev.category.filter(
        (item) => item._id !== categoryId
      ),
    }));
  };

  // Update subcategory
  const handleSubmitSubcategory = async (e) => {
    e.preventDefault();

    if (!subcategoryData.name.trim()) {
      toast.error(t("editSubCategory.nameRequired"));
      return;
    }

    if (!subcategoryData.image) {
      toast.error(t("editSubCategory.imageRequired"));
      return;
    }

    if (!subcategoryData.category.length) {
      toast.error(t("editSubCategory.categoryRequired"));
      return;
    }

    try {
      setSubmitting(true);

      const response = await Axios({
        ...SummaryApi.updateSubCategory,
        data: subcategoryData,
      });

      const responseData = response.data;

      if (responseData.success) {
        toast.success(
          responseData.message ||
            t("editSubCategory.updateSuccess")
        );

        if (fetchData) {
          await fetchData();
        }

        if (close) {
          close();
        }
      } else {
        toast.error(
          responseData.message ||
            t("editSubCategory.updateError")
        );
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setSubmitting(false);
    }
  };

  const isValid =
    subcategoryData.name.trim() &&
    subcategoryData.image &&
    subcategoryData.category.length > 0 &&
    !uploading &&
    !submitting;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-5"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-neutral-900 shadow-2xl border border-gray-100 dark:border-neutral-700">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FiLayers size={21} />
            </div>

            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
                {t("editSubCategory.title")}
              </h1>

              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                {t("editSubCategory.description")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label={t("editSubCategory.close")}
            className="flex items-center justify-center w-9 h-9 shrink-0 rounded-xl text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all cursor-pointer"
          >
            <IoCloseSharp size={23} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmitSubcategory}
          className="p-5 sm:p-7 grid gap-6"
        >
          {/* Name */}
          <div className="grid gap-2">
            <label
              htmlFor="subcategoryName"
              className="text-sm font-semibold text-gray-700 dark:text-gray-200"
            >
              {t("editSubCategory.name")}
            </label>

            <input
              type="text"
              id="subcategoryName"
              name="name"
              value={subcategoryData.name}
              onChange={handleChange}
              placeholder={t("editSubCategory.namePlaceholder")}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-gray-800 dark:text-white placeholder:text-gray-400 outline-none focus:border-green-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-green-500/10 dark:focus:ring-blue-500/10 transition-all"
            />
          </div>

          {/* Image */}
          <div className="grid gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              {t("editSubCategory.image")}
            </label>

            <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50/70 dark:bg-neutral-800/50">
              {/* Image Preview */}
              <div className="w-full sm:w-36 h-36 shrink-0 flex items-center justify-center overflow-hidden rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
                {subcategoryData.image ? (
                  <img
                    src={subcategoryData.image}
                    alt={t("editSubCategory.imageAlt")}
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <HiOutlinePhotograph size={35} />
                    <span className="text-xs">
                      {t("editSubCategory.noImage")}
                    </span>
                  </div>
                )}
              </div>

              {/* Upload */}
              <div className="flex-1 w-full">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  {t("editSubCategory.uploadTitle")}
                </p>

                <p className="text-xs text-gray-400 mb-4">
                  {t("editSubCategory.uploadDescription")}
                </p>

                <label
                  htmlFor="editSubCategoryImage"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    uploading
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20 cursor-pointer"
                  }`}
                >
                  {uploading ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      {t("editSubCategory.uploading")}
                    </>
                  ) : (
                    <>
                      <IoCloudUploadOutline size={19} />
                      {t("editSubCategory.changeImage")}
                    </>
                  )}
                </label>

                <input
                  type="file"
                  id="editSubCategoryImage"
                  accept="image/*"
                  className="hidden"
                  disabled={uploading}
                  onChange={handleUploadSubcategoryImage}
                />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="grid gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              {t("editSubCategory.categories")}
            </label>

            <div className="rounded-xl border border-gray-200 dark:border-neutral-700 overflow-hidden focus-within:border-green-500 dark:focus-within:border-blue-500 transition-all">
              {/* Selected Categories */}
              <div className="flex flex-wrap gap-2 p-3 min-h-14">
                {subcategoryData.category.length > 0 ? (
                  subcategoryData.category.map((cat) => (
                    <div
                      key={cat._id}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50 text-green-700 dark:bg-blue-500/10 dark:text-blue-400 border border-green-100 dark:border-blue-500/20"
                    >
                      <span className="text-xs font-semibold">
                        {getCategoryName(cat)}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          handleRemoveCategorySelected(cat._id)
                        }
                        className="hover:text-red-500 transition-colors cursor-pointer"
                        title={t("editSubCategory.removeCategory")}
                        aria-label={t("editSubCategory.removeCategory")}
                      >
                        <IoMdClose size={17} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-400 py-1">
                    {t("editSubCategory.noCategories")}
                  </p>
                )}
              </div>

              {/* Category Select */}
              <div className="border-t border-gray-200 dark:border-neutral-700">
                <select
                  defaultValue=""
                  onChange={handleAddCategory}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-neutral-800 text-gray-700 dark:text-gray-200 text-sm outline-none cursor-pointer"
                >
                  <option value="">
                    {t("editSubCategory.addCategory")}
                  </option>

                  {allCategory?.map((category) => (
                    <option
                      value={category._id}
                      key={category._id}
                    >
                      {getCategoryName(category)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="text-xs text-gray-400">
              {t("editSubCategory.multipleCategoriesHint")}
            </p>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-neutral-800">
            <button
              type="button"
              onClick={close}
              disabled={submitting}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-neutral-800 font-semibold text-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t("editSubCategory.cancel")}
            </button>

            <button
              type="submit"
              disabled={!isValid}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                isValid
                  ? "bg-green-600 dark:bg-blue-600 dark:hover:bg-blue-700 hover:bg-green-700 text-white shadow-sm hover:shadow-md cursor-pointer active:scale-95"
                  : "bg-gray-200 dark:bg-neutral-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
              }`}
            >
              {submitting ? (
                <>
                  <FaSpinner className="animate-spin" />
                  {t("editSubCategory.saving")}
                </>
              ) : (
                <>
                  <FiTag size={17} />
                  {t("editSubCategory.save")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EditSubCategory;
