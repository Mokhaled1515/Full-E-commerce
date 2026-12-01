
import React, { useState } from "react";
import {
  FaCloudUploadAlt,
  FaBoxOpen,
  FaTags,
  FaLayerGroup,
} from "react-icons/fa";
import {
  FiPackage,
  FiDollarSign,
  FiPercent,
  FiPlus,
  FiUpload,
} from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { HiOutlinePhotograph } from "react-icons/hi";

import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import uploadImage from "../utils/UploadImage";
import Loading from "../components/Loading";
import ViewImage from "../components/ViewImage";
import AddFieldComponent from "../components/AddFieldComponent";

import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import AxiosToastError from "../utils/AxiosToatsError";
import SuccessAlert from "../utils/SuccessAlert";

const initialData = {
  name: "",
  image: [],
  products: [],
  category: [],
  subCategory: [],
  unit: "",
  stock: "",
  price: "",
  discount: "",
  description: "",
  more_details: {},
};

const UploadProduct = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [data, setData] = useState(initialData);

  const [imageLoading, setImageLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [ViewImageURL, setViewImageURL] = useState("");

  const [selectCategory, setSelectCategory] = useState("");
  const [selectSubCategory, setSelectSubCategory] = useState("");

  const [openAddField, setOpenAddField] = useState(false);
  const [fieldName, setFieldName] = useState("");

  const allCategory =
    useSelector((state) => state.product.allCategory) || [];

  const allSubCategory =
    useSelector((state) => state.product.allSubCategory) || [];

  const getLocalizedName = (item) => {
    if (isArabic) {
      return item?.nameAr || item?.name || "";
    }

    return item?.nameEn || item?.name || "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUploadImage = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setImageLoading(true);

      const response = await uploadImage(file);
      const imageUrl = response?.data?.data?.url;

      if (!imageUrl) {
        throw new Error("Image upload failed");
      }

      setData((prev) => ({
        ...prev,
        image: [...prev.image, imageUrl],
      }));
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setImageLoading(false);
      e.target.value = "";
    }
  };

  const handleDeleteImage = (index) => {
    setData((prev) => ({
      ...prev,
      image: prev.image.filter((_, i) => i !== index),
    }));
  };

  const handleAddCategory = (e) => {
    const value = e.target.value;

    if (!value) return;

    const category = allCategory.find(
      (el) => el._id === value
    );

    if (!category) return;

    setData((prev) => {
      const alreadyExists = prev.category.some(
        (el) => el._id === category._id
      );

      if (alreadyExists) return prev;

      return {
        ...prev,
        category: [...prev.category, category],
      };
    });

    setSelectCategory("");
  };

  const handleRemoveCategory = (index) => {
    setData((prev) => ({
      ...prev,
      category: prev.category.filter((_, i) => i !== index),
    }));
  };

  const handleAddSubCategory = (e) => {
    const value = e.target.value;

    if (!value) return;

    const subCategory = allSubCategory.find(
      (el) => el._id === value
    );

    if (!subCategory) return;

    setData((prev) => {
      const alreadyExists = prev.subCategory.some(
        (el) => el._id === subCategory._id
      );

      if (alreadyExists) return prev;

      return {
        ...prev,
        subCategory: [...prev.subCategory, subCategory],
      };
    });

    setSelectSubCategory("");
  };

  const handleRemoveSubCategory = (index) => {
    setData((prev) => ({
      ...prev,
      subCategory: prev.subCategory.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const handleAddField = () => {
    const name = fieldName.trim();

    if (!name) return;

    if (
      Object.keys(data.more_details).some(
        (key) => key.toLowerCase() === name.toLowerCase()
      )
    ) {
      return;
    }

    setData((prev) => ({
      ...prev,
      more_details: {
        ...prev.more_details,
        [name]: "",
      },
    }));

    setFieldName("");
    setOpenAddField(false);
  };

  const handleMoreDetailsChange = (key, value) => {
    setData((prev) => ({
      ...prev,
      more_details: {
        ...prev.more_details,
        [key]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (imageLoading || isSubmitting) return;

    try {
      setIsSubmitting(true);

      const response = await Axios.post(
        SummaryApi.createProduct.url,
        data
      );

      const responseData = response.data;

      if (responseData.success) {
        SuccessAlert(
          responseData.message || t("uploadProduct.success")
        );

        setData({ ...initialData });
        setSelectCategory("");
        setSelectSubCategory("");
        setFieldName("");
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = `
    w-full px-4 py-3 rounded-xl border
    border-gray-200 dark:border-neutral-700
    bg-gray-50 dark:bg-neutral-800
    text-gray-800 dark:text-gray-100
    placeholder:text-gray-400 dark:placeholder:text-gray-500
    text-start outline-none transition-all duration-200
    focus:border-green-500 dark:focus:border-blue-500
    focus:ring-4 focus:ring-green-500/10 dark:focus:ring-blue-500/10
  `;

  const labelClass =
    "text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5";

  const iconPosition = isArabic ? "right-3" : "left-3";
  const inputIconPadding = isArabic ? "pr-10" : "pl-10";

  const SectionHeading = ({ icon: Icon, title, subtitle }) => (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-green-50 dark:bg-blue-500/10 text-green-600 dark:text-blue-400">
        <Icon size={19} />
      </div>

      <div>
        <h3 className="font-bold text-gray-800 dark:text-white">
          {title}
        </h3>

        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
          {subtitle}
        </p>
      </div>
    </div>
  );

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full min-w-0 pb-8 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-blue-500/10 flex items-center justify-center text-green-600 dark:text-blue-400">
              <FaBoxOpen size={20} />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
              {t("uploadProduct.title")}
            </h2>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {t("uploadProduct.description")}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-green-700 dark:text-blue-400 bg-green-50 dark:bg-blue-500/10 px-3 py-2 rounded-lg w-fit">
          <FiPackage size={15} />
          {t("uploadProduct.management")}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 sm:p-6 shadow-sm">
          <SectionHeading
            icon={FiPackage}
            title={t("uploadProduct.basicInfo")}
            subtitle={t("uploadProduct.basicInfoDescription")}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="grid gap-1.5">
              <label htmlFor="name" className={labelClass}>
                {t("uploadProduct.productName")}
                <span className="text-red-500 mx-1">*</span>
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder={t("uploadProduct.productNamePlaceholder")}
                value={data.name}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="unit" className={labelClass}>
                {t("uploadProduct.unit")}
                <span className="text-red-500 mx-1">*</span>
              </label>

              <input
                type="text"
                id="unit"
                name="unit"
                placeholder={t("uploadProduct.unitPlaceholder")}
                value={data.unit}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="grid gap-1.5 md:col-span-2">
              <label htmlFor="description" className={labelClass}>
                {t("uploadProduct.productDescription")}
                <span className="text-red-500 mx-1">*</span>
              </label>

              <textarea
                id="description"
                name="description"
                placeholder={t("uploadProduct.descriptionPlaceholder")}
                value={data.description}
                onChange={handleChange}
                required
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 sm:p-6 shadow-sm">
          <SectionHeading
            icon={HiOutlinePhotograph}
            title={t("uploadProduct.productImages")}
            subtitle={t("uploadProduct.imagesDescription")}
          />

          <label
            htmlFor="productImage"
            className={`
              relative flex flex-col items-center justify-center
              w-full min-h-40 p-6 rounded-2xl border-2 border-dashed
              border-gray-200 dark:border-neutral-700
              bg-gray-50 dark:bg-neutral-800/50
              hover:border-green-500 dark:hover:border-blue-500
              hover:bg-green-50/50 dark:hover:bg-blue-500/5
              transition-all duration-200 cursor-pointer
              ${imageLoading ? "pointer-events-none opacity-70" : ""}
            `}
          >
            {imageLoading ? (
              <Loading />
            ) : (
              <>
                <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-blue-500/10 flex items-center justify-center text-green-600 dark:text-blue-400 mb-3">
                  <FaCloudUploadAlt size={30} />
                </div>

                <p className="font-semibold text-gray-700 dark:text-gray-200 text-center">
                  {t("uploadProduct.uploadPrompt")}
                </p>

                <p className="text-xs text-gray-400 mt-1 text-center">
                  {t("uploadProduct.uploadHint")}
                </p>

                <span className="mt-3 flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-blue-400">
                  <FiUpload size={16} />
                  {t("uploadProduct.browseImages")}
                </span>
              </>
            )}

            <input
              type="file"
              id="productImage"
              className="hidden"
              onChange={handleUploadImage}
              accept="image/*"
              disabled={imageLoading}
            />
          </label>

          {data.image.length > 0 && (
            <div className="mt-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                  {t("uploadProduct.uploadedImages")}
                </p>

                <span className="text-xs px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400">
                  {data.image.length} {t("uploadProduct.imagesCount")}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {data.image.map((img, index) => (
                  <div
                    key={img + index}
                    className="relative group w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800"
                  >
                    <img
                      src={img}
                      alt={`${t("uploadProduct.productImageAlt")} ${index + 1}`}
                      className="w-full h-full object-contain p-1 cursor-pointer"
                      onClick={() => setViewImageURL(img)}
                    />

                    <button
                      type="button"
                      onClick={() => handleDeleteImage(index)}
                      title={t("uploadProduct.deleteImage")}
                      aria-label={t("uploadProduct.deleteImage")}
                      className="absolute top-1.5 end-1.5 w-7 h-7 flex items-center justify-center rounded-lg bg-red-500 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer shadow-md"
                    >
                      <MdDeleteOutline size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 sm:p-6 shadow-sm">
            <SectionHeading
              icon={FaTags}
              title={t("uploadProduct.category")}
              subtitle={t("uploadProduct.categoryDescription")}
            />

            <select
              value={selectCategory}
              onChange={handleAddCategory}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="">
                {t("uploadProduct.selectCategory")}
              </option>

              {allCategory.map((category) => (
                <option
                  key={category._id}
                  value={category._id}
                  disabled={data.category.some(
                    (item) => item._id === category._id
                  )}
                >
                  {getLocalizedName(category)}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-2 mt-4">
              {data.category.map((category, index) => (
                <div
                  key={category._id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 dark:bg-blue-500/10 text-green-700 dark:text-blue-400 text-sm font-medium"
                >
                  <span>{getLocalizedName(category)}</span>

                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(index)}
                    title={t("uploadProduct.remove")}
                    aria-label={t("uploadProduct.remove")}
                    className="hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <IoMdClose size={17} />
                  </button>
                </div>
              ))}

              {data.category.length === 0 && (
                <p className="text-xs text-gray-400">
                  {t("uploadProduct.noCategories")}
                </p>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 sm:p-6 shadow-sm">
            <SectionHeading
              icon={FaLayerGroup}
              title={t("uploadProduct.subCategory")}
              subtitle={t("uploadProduct.subCategoryDescription")}
            />

            <select
              value={selectSubCategory}
              onChange={handleAddSubCategory}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="">
                {t("uploadProduct.selectSubCategory")}
              </option>

              {allSubCategory.map((category) => (
                <option
                  key={category._id}
                  value={category._id}
                  disabled={data.subCategory.some(
                    (item) => item._id === category._id
                  )}
                >
                  {getLocalizedName(category)}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-2 mt-4">
              {data.subCategory.map((category, index) => (
                <div
                  key={category._id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 dark:bg-blue-500/10 text-green-700 dark:text-blue-400 text-sm font-medium"
                >
                  <span>{getLocalizedName(category)}</span>

                  <button
                    type="button"
                    onClick={() => handleRemoveSubCategory(index)}
                    title={t("uploadProduct.remove")}
                    aria-label={t("uploadProduct.remove")}
                    className="hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <IoMdClose size={17} />
                  </button>
                </div>
              ))}

              {data.subCategory.length === 0 && (
                <p className="text-xs text-gray-400">
                  {t("uploadProduct.noSubCategories")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 sm:p-6 shadow-sm">
          <SectionHeading
            icon={FiDollarSign}
            title={t("uploadProduct.pricingInventory")}
            subtitle={t("uploadProduct.pricingDescription")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            <div className="grid gap-1.5">
              <label htmlFor="stock" className={labelClass}>
                {t("uploadProduct.stock")}
                <span className="text-red-500 mx-1">*</span>
              </label>

              <div className="relative">
                <FiPackage
                  className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-gray-400`}
                />

                <input
                  type="number"
                  id="stock"
                  name="stock"
                  min="0"
                  placeholder={t("uploadProduct.stockPlaceholder")}
                  value={data.stock}
                  onChange={handleChange}
                  required
                  className={`${inputClass} ${inputIconPadding}`}
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="price" className={labelClass}>
                {t("uploadProduct.price")}
                <span className="text-red-500 mx-1">*</span>
              </label>

              <div className="relative">
                <FiDollarSign
                  className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-gray-400`}
                />

                <input
                  type="number"
                  id="price"
                  name="price"
                  min="0"
                  step="0.01"
                  placeholder={t("uploadProduct.pricePlaceholder")}
                  value={data.price}
                  onChange={handleChange}
                  required
                  className={`${inputClass} ${inputIconPadding}`}
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="discount" className={labelClass}>
                {t("uploadProduct.discount")}
                <span className="text-red-500 mx-1">*</span>
              </label>

              <div className="relative">
                <FiPercent
                  className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-gray-400`}
                />

                <input
                  type="number"
                  id="discount"
                  name="discount"
                  min="0"
                  max="100"
                  placeholder={t("uploadProduct.discountPlaceholder")}
                  value={data.discount}
                  onChange={handleChange}
                  required
                  className={`${inputClass} ${inputIconPadding}`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <SectionHeading
              icon={FaLayerGroup}
              title={t("uploadProduct.additionalDetails")}
              subtitle={t("uploadProduct.additionalDetailsDescription")}
            />

            <button
              type="button"
              onClick={() => setOpenAddField(true)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 dark:bg-blue-600 dark:hover:bg-blue-700 hover:bg-green-700 text-white text-sm font-semibold transition-all duration-200 shadow-sm cursor-pointer shrink-0"
            >
              <FiPlus size={17} />
              {t("uploadProduct.addField")}
            </button>
          </div>

          {Object.keys(data.more_details).length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {Object.keys(data.more_details).map((key) => (
                <div className="grid gap-1.5" key={key}>
                  <label
                    htmlFor={`more-${key}`}
                    className={labelClass}
                  >
                    {key}
                  </label>

                  <input
                    type="text"
                    id={`more-${key}`}
                    value={data.more_details[key]}
                    onChange={(e) =>
                      handleMoreDetailsChange(key, e.target.value)
                    }
                    required
                    placeholder={t("uploadProduct.fieldPlaceholder", {
                      field: key,
                    })}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 rounded-xl bg-gray-50 dark:bg-neutral-800/50 border border-dashed border-gray-200 dark:border-neutral-700">
              <FaLayerGroup
                size={25}
                className="text-gray-300 dark:text-neutral-600 mb-2"
              />

              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t("uploadProduct.noAdditionalFields")}
              </p>

              <p className="text-xs text-gray-400 mt-1 text-center">
                {t("uploadProduct.additionalFieldsHint")}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 sm:p-5 shadow-sm">
          <p className="text-xs text-gray-400">
            <span className="text-red-500">*</span>{" "}
            {t("uploadProduct.requiredFields")}
          </p>

          <button
            type="submit"
            disabled={imageLoading || isSubmitting}
            className={`
              w-full sm:w-auto min-w-44
              flex items-center justify-center gap-2
              px-7 py-3 rounded-xl text-white font-semibold
              transition-all duration-200 shadow-sm
              ${
                imageLoading || isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 dark:bg-blue-600 dark:hover:bg-blue-700 hover:bg-green-700 active:scale-95 cursor-pointer"
              }
            `}
          >
            {isSubmitting ? (
              <>
                <Loading />
                <span>{t("uploadProduct.submitting")}</span>
              </>
            ) : (
              <>
                <FiPlus size={19} />
                <span>{t("uploadProduct.submit")}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {ViewImageURL && (
        <ViewImage
          url={ViewImageURL}
          close={() => setViewImageURL("")}
        />
      )}

      {openAddField && (
        <AddFieldComponent
          value={fieldName}
          onChange={(e) => setFieldName(e.target.value)}
          submit={handleAddField}
          close={() => {
            setOpenAddField(false);
            setFieldName("");
          }}
        />
      )}
    </section>
  );
};

export default UploadProduct;
