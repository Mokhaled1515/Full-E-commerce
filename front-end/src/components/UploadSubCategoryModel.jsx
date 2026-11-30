

import React, { useState } from "react";
import { IoCloseSharp, IoCloudUploadOutline } from "react-icons/io5";
import { createPortal } from "react-dom";
import { IoMdClose } from "react-icons/io";
import { HiOutlineCollection, HiOutlineTag } from "react-icons/hi";
import { FiImage } from "react-icons/fi";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import uploadImage from "../utils/UploadImage";
import Axios from "../utils/Axios";
import SummaryApi from "./Common/SummerCommon";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToatsError";

const UploadSubCategoryModel = ({ close, fetchData }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [subcategoryData, setSubcategoryData] = useState({
    name: "",
    image: "",
    category: [],
  });

  const [imageLoading, setImageLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const allCategory = useSelector(
    (state) => state.product.allCategory
  ) || [];

  const getCategoryName = (category) => {
    if (!category) return "";

    if (isArabic) {
      return category.nameAr || category.name;
    }

    return category.nameEn || category.name;
  };

  const handleClose = () => {
    if (imageLoading || submitting) return;
    close?.();
  };

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setSubcategoryData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload Image
  const handleUploadSubcategoryImage = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(t("uploadSubCategory.invalidImage"));
      e.target.value = "";
      return;
    }

    try {
      setImageLoading(true);

      const response = await uploadImage(file);
      const imageResponse = response.data;

      if (imageResponse?.data?.url) {
        setSubcategoryData((prev) => ({
          ...prev,
          image: imageResponse.data.url,
        }));

        toast.success(t("uploadSubCategory.imageSuccess"));
      } else {
        toast.error(t("uploadSubCategory.imageFailed"));
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setImageLoading(false);
      e.target.value = "";
    }
  };

  // Remove Selected Category
  const handleRemoveCategorySelected = (categoryId) => {
    setSubcategoryData((prev) => ({
      ...prev,
      category: prev.category.filter(
        (category) => category._id !== categoryId
      ),
    }));
  };

  // Select Category
  const handleSelectCategory = (e) => {
    const value = e.target.value;

    if (!value) return;

    const categoryDetails = allCategory.find(
      (el) => el._id === value
    );

    if (!categoryDetails) return;

    setSubcategoryData((prev) => {
      const alreadySelected = prev.category.some(
        (el) => el._id === value
      );

      if (alreadySelected) return prev;

      return {
        ...prev,
        category: [...prev.category, categoryDetails],
      };
    });

    e.target.value = "";
  };

  // Submit
  const handleSubmitSubcategory = async (e) => {
    e.preventDefault();

    if (submitting || imageLoading) return;

    if (!subcategoryData.name.trim()) {
      toast.error(t("uploadSubCategory.nameRequired"));
      return;
    }

    if (!subcategoryData.image) {
      toast.error(t("uploadSubCategory.imageRequired"));
      return;
    }

    if (!subcategoryData.category.length) {
      toast.error(t("uploadSubCategory.categoryRequired"));
      return;
    }

    try {
      setSubmitting(true);

      const response = await Axios({
        ...SummaryApi.createSubCategory,
        data: {
          ...subcategoryData,
          name: subcategoryData.name.trim(),
        },
      });

      const responseData = response.data;

      if (responseData.success) {
        toast.success(
          responseData.message || t("uploadSubCategory.createSuccess")
        );

        fetchData?.();
        close?.();
      } else {
        toast.error(
          responseData.message || t("uploadSubCategory.createFailed")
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
    subcategoryData.category.length > 0;

  return createPortal(
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="
  fixed inset-0 z-[9999]
  flex items-center justify-center
  overflow-hidden bg-black/60
  p-2 backdrop-blur-sm sm:p-4
"
      // className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-5"
      onClick={handleClose}
    >
      <div
        // className="
        //   relative flex max-h-[92vh] w-full max-w-2xl flex-col
        //   overflow-hidden rounded-2xl border border-gray-100
        //   bg-white shadow-2xl dark:border-neutral-800
        //   dark:bg-neutral-900
        // "
        className="
                  relative flex w-full min-w-0 max-w-2xl
                  flex-col overflow-hidden rounded-2xl
                  border border-gray-100 bg-white shadow-2xl
                  dark:border-neutral-800 dark:bg-neutral-900
                  "
        style={{
          maxHeight: "calc(100dvh - 24px)",
        }}
        data-aos="zoom-in"
        data-aos-duration="300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-100 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
              <HiOutlineCollection size={23} />
            </div>

            <div>

              <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                {t("uploadSubCategory.title")}
              </h2>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t("uploadSubCategory.subtitle")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={imageLoading || submitting}
            aria-label={t("uploadSubCategory.close")}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-gray-500 transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-400 dark:hover:bg-red-500/10"
          >
            <IoCloseSharp size={23} />
          </button>
        </div>

        {/* Form Content */}
        <form
          onSubmit={handleSubmitSubcategory}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          <div className="grid gap-5 p-5 sm:p-6">

            {/* Name */}
            <div className="grid gap-2">
              <label
                htmlFor="subcategoryName"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                {t("uploadSubCategory.name")}
              </label>

              <input
                type="text"
                id="subcategoryName"
                name="name"
                value={subcategoryData.name}
                onChange={handleChange}
                disabled={submitting}
                placeholder={t("uploadSubCategory.namePlaceholder")}
                className="
                  w-full rounded-xl border border-gray-200
                  bg-gray-50 px-4 py-3 text-sm text-gray-800
                  outline-none transition placeholder:text-gray-400
                  focus:border-green-500 focus:ring-2
                  focus:ring-green-500/10
                  disabled:opacity-60
                  dark:border-neutral-700 dark:bg-neutral-800
                  dark:text-white dark:focus:border-blue-500
                  dark:focus:ring-blue-500/10
                "
              />
            </div>

            {/* Image Upload */}
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                {t("uploadSubCategory.image")}
              </label>

              <div className="flex flex-col items-center gap-4 sm:flex-row">

                {/* Image Preview */}
                <div className="relative flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 sm:w-36 dark:border-neutral-700 dark:bg-neutral-800">
                  {imageLoading ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-100 border-t-green-600 dark:border-neutral-700 dark:border-t-blue-500" />

                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {t("uploadSubCategory.uploading")}
                      </span>
                    </div>
                  ) : subcategoryData.image ? (
                    <>
                      <img
                        src={subcategoryData.image}
                        alt={t("uploadSubCategory.imageAlt")}
                        className="h-full w-full object-contain p-2"
                      />

                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() =>
                          setSubcategoryData((prev) => ({
                            ...prev,
                            image: "",
                          }))
                        }
                        aria-label={t("uploadSubCategory.removeImage")}
                        className="absolute end-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-red-500 text-white transition hover:bg-red-600 disabled:opacity-50"
                      >
                        <IoMdClose size={18} />
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                      <FiImage size={35} />
                      <span className="text-xs">
                        {t("uploadSubCategory.noImage")}
                      </span>
                    </div>
                  )}
                </div>

                {/* Upload Button */}
                <div className="w-full flex-1">
                  <label
                    htmlFor="uploadSubCategoryImage"
                    className={`
                      flex min-h-36 w-full flex-col items-center
                      justify-center gap-2 rounded-xl border-2
                      border-dashed border-gray-200 bg-gray-50/70
                      transition dark:border-neutral-700
                      dark:bg-neutral-800/50
                      ${imageLoading || submitting
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer hover:border-green-400 hover:bg-green-50/50 dark:hover:border-blue-500 dark:hover:bg-blue-500/5"
                      }
                    `}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <IoCloudUploadOutline size={25} />
                    </div>

                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                      {t("uploadSubCategory.uploadImage")}
                    </span>

                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {t("uploadSubCategory.uploadHint")}
                    </span>
                  </label>

                  <input
                    type="file"
                    id="uploadSubCategoryImage"
                    accept="image/*"
                    className="hidden"
                    disabled={imageLoading || submitting}
                    onChange={handleUploadSubcategoryImage}
                  />
                </div>
              </div>
            </div>

            {/* Select Category */}
            <div className="grid gap-2">
              <label
                htmlFor="categorySelect"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                {t("uploadSubCategory.parentCategory")}
              </label>

              <div className="space-y-3 rounded-xl border border-gray-200 bg-gray-50/50 p-3 dark:border-neutral-700 dark:bg-neutral-800/50">

                {/* Selected Categories */}
                {subcategoryData.category.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {subcategoryData.category.map((cat) => (
                      <div
                        key={cat._id}
                        className="
                          inline-flex items-center gap-2 rounded-lg
                          border border-green-100 bg-green-50 px-3 py-2
                          text-sm font-medium text-green-700
                          dark:border-blue-500/20 dark:bg-blue-500/10
                          dark:text-blue-400
                        "
                      >
                        <HiOutlineTag size={15} />

                        <span>{getCategoryName(cat)}</span>

                        <button
                          type="button"
                          disabled={submitting}
                          aria-label={t("uploadSubCategory.removeCategory", {
                            name: getCategoryName(cat),
                          })}
                          onClick={() =>
                            handleRemoveCategorySelected(cat._id)
                          }
                          className="ms-1 cursor-pointer transition-colors hover:text-red-500 disabled:opacity-50"
                        >
                          <IoMdClose size={17} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <select
                  id="categorySelect"
                  value=""
                  disabled={submitting || allCategory.length === 0}
                  onChange={handleSelectCategory}
                  className="
                    w-full cursor-pointer rounded-lg border
                    border-gray-200 bg-white px-3 py-3
                    text-sm text-gray-700 outline-none transition
                    focus:border-green-500
                    disabled:cursor-not-allowed disabled:opacity-60
                    dark:border-neutral-700 dark:bg-neutral-900
                    dark:text-gray-200 dark:focus:border-blue-500
                  "
                >
                  <option value="">
                    {allCategory.length
                      ? t("uploadSubCategory.selectCategory")
                      : t("uploadSubCategory.noCategories")}
                  </option>

                  {allCategory.map((category) => (
                    <option
                      key={category._id}
                      value={category._id}
                      disabled={subcategoryData.category.some(
                        (el) => el._id === category._id
                      )}
                    >
                      {getCategoryName(category)}
                    </option>
                  ))}
                </select>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {t("uploadSubCategory.categoryHint")}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex shrink-0 flex-col-reverse items-center justify-end gap-3 border-t border-gray-100 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:flex-row sm:px-6">
            <button
              type="button"
              onClick={handleClose}
              disabled={imageLoading || submitting}
              className="
                w-full cursor-pointer rounded-xl border
                border-gray-200 px-6 py-3 text-sm font-semibold
                text-gray-600 transition hover:bg-gray-50
                disabled:cursor-not-allowed disabled:opacity-50
                dark:border-neutral-700 dark:text-gray-300
                dark:hover:bg-neutral-800 sm:w-auto
              "
            >
              {t("uploadSubCategory.cancel")}
            </button>

            <button
              type="submit"
              disabled={!isValid || imageLoading || submitting}
              className={`
                flex w-full items-center justify-center gap-2
                rounded-xl px-7 py-3 text-sm font-semibold
                text-white shadow-sm transition sm:w-auto
                ${isValid && !imageLoading && !submitting
                  ? "cursor-pointer bg-green-600 hover:bg-green-700 active:scale-[0.98] dark:bg-blue-600 dark:hover:bg-blue-700"
                  : "cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-neutral-700 dark:text-gray-400"
                }
              `}
            >
              {submitting && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              )}

              {submitting
                ? t("uploadSubCategory.creating")
                : t("uploadSubCategory.create")}
            </button>
          </div>
        </form>
      </div>
    </section>,
    document.body
  );
};

export default UploadSubCategoryModel;








