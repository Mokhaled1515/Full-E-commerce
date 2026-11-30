
// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import { useTranslation } from "react-i18next";

// import { FaCloudUploadAlt } from "react-icons/fa";
// import {
//   FiPackage,
//   FiTag,
//   FiLayers,
//   FiBox,
//   FiDollarSign,
//   FiPercent,
//   FiPlus,
//   FiX,
//   FiImage,
//   FiSave,
// } from "react-icons/fi";
// import { MdDeleteOutline } from "react-icons/md";
// import { IoClose } from "react-icons/io5";

// import uploadImage from "../utils/UploadImage";
// import Loading from "../components/Loading";
// import ViewImage from "../components/ViewImage";
// import AddFieldComponent from "../components/AddFieldComponent";
// import Axios from "../utils/Axios";
// import SummaryApi from "../components/Common/SummerCommon";
// import AxiosToastError from "../utils/AxiosToatsError";
// import SuccessAlert from "../utils/SuccessAlert";

// const EditProductAdmin = ({
//   close,
//   data: propsData,
//   fetchProductData,
// }) => {
//   const { t, i18n } = useTranslation();
//   const isArabic = i18n.language?.startsWith("ar");

//   const allCategory = useSelector(
//     (state) => state.product.allCategory
//   );

//   const allSubCategory = useSelector(
//     (state) => state.product.allSubCategory
//   );

//   const [data, setData] = useState({
//     _id: propsData._id,
//     name: propsData.name || "",
//     image: propsData.image || [],
//     category: propsData.category || [],
//     subCategory: propsData.subCategory || [],
//     unit: propsData.unit || "",
//     stock: propsData.stock ?? "",
//     price: propsData.price ?? "",
//     discount: propsData.discount ?? "",
//     description: propsData.description || "",
//     more_details: propsData.more_details || {},
//   });

//   const [imageLoading, setImageLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [viewImageURL, setViewImageURL] = useState("");
//   const [selectCategory, setSelectCategory] = useState("");
//   const [selectSubCategory, setSelectSubCategory] = useState("");
//   const [openAddField, setOpenAddField] = useState(false);
//   const [fieldName, setFieldName] = useState("");

//   const fieldClass =
//     "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-500/10";

//   const labelClass =
//     "mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200";

//   const getLocalizedName = (item) => {
//     if (!item) return "";

//     if (isArabic) {
//       return item.nameAr || item.name;
//     }

//     return item.nameEn || item.name;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Upload product image
//   const handleUploadImage = async (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     try {
//       setImageLoading(true);

//       const response = await uploadImage(file);
//       const imageUrl = response?.data?.data?.url;

//       if (!imageUrl) {
//         throw new Error("Image upload failed");
//       }

//       setData((prev) => ({
//         ...prev,
//         image: [...prev.image, imageUrl],
//       }));
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setImageLoading(false);
//       e.target.value = "";
//     }
//   };

//   // Remove product image
//   const handleDeleteImage = (index) => {
//     setData((prev) => ({
//       ...prev,
//       image: prev.image.filter((_, i) => i !== index),
//     }));
//   };

//   // Add category
//   const handleSelectCategory = (e) => {
//     const value = e.target.value;

//     if (!value) return;

//     const category = allCategory.find(
//       (item) => item._id === value
//     );

//     if (!category) return;

//     setData((prev) => {
//       const alreadyExists = prev.category.some(
//         (item) => item._id === category._id
//       );

//       if (alreadyExists) return prev;

//       return {
//         ...prev,
//         category: [...prev.category, category],
//       };
//     });

//     setSelectCategory("");
//   };

//   // Remove category
//   const handleRemoveCategory = (id) => {
//     setData((prev) => ({
//       ...prev,
//       category: prev.category.filter(
//         (item) => item._id !== id
//       ),
//     }));
//   };

//   // Add subcategory
//   const handleSelectSubCategory = (e) => {
//     const value = e.target.value;

//     if (!value) return;

//     const subCategory = allSubCategory.find(
//       (item) => item._id === value
//     );

//     if (!subCategory) return;

//     setData((prev) => {
//       const alreadyExists = prev.subCategory.some(
//         (item) => item._id === subCategory._id
//       );

//       if (alreadyExists) return prev;

//       return {
//         ...prev,
//         subCategory: [...prev.subCategory, subCategory],
//       };
//     });

//     setSelectSubCategory("");
//   };

//   // Remove subcategory
//   const handleRemoveSubCategory = (id) => {
//     setData((prev) => ({
//       ...prev,
//       subCategory: prev.subCategory.filter(
//         (item) => item._id !== id
//       ),
//     }));
//   };

//   // Add additional field
//   const handleAddField = () => {
//     const trimmedName = fieldName.trim();

//     if (!trimmedName) return;

//     if (
//       Object.prototype.hasOwnProperty.call(
//         data.more_details,
//         trimmedName
//       )
//     ) {
//       return;
//     }

//     setData((prev) => ({
//       ...prev,
//       more_details: {
//         ...prev.more_details,
//         [trimmedName]: "",
//       },
//     }));

//     setFieldName("");
//     setOpenAddField(false);
//   };

//   // Update additional field value
//   const handleMoreDetailsChange = (key, value) => {
//     setData((prev) => ({
//       ...prev,
//       more_details: {
//         ...prev.more_details,
//         [key]: value,
//       },
//     }));
//   };

//   // Submit updated product
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSubmitting(true);

//       const response = await Axios({
//         ...SummaryApi.updateProductDetails,
//         data,
//       });

//       const responseData = response.data;

//       if (responseData.success) {
//         SuccessAlert(responseData.message);

//         if (close) {
//           close();
//         }

//         if (fetchProductData) {
//           fetchProductData();
//         }
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <section
//       dir={isArabic ? "rtl" : "ltr"}
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-5"
//     >
//       <div
//         data-aos="zoom-in"
//         data-aos-duration="250"
//         className="flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
//       >
//         {/* Header */}
//         <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900 sm:px-6">
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
//               <FiPackage size={23} />
//             </div>

//             <div>
//               <h2 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
//                 {t("editProduct.title")}
//               </h2>

//               <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
//                 {t("editProduct.subtitle")}
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={close}
//             aria-label={t("editProduct.close")}
//             className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-gray-400 transition-all hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10"
//           >
//             <IoClose size={23} />
//           </button>
//         </div>

//         {/* Form Content */}
//         <div className="scrollcarCustome flex-1 overflow-y-auto p-4 sm:p-6">
//           <form
//             onSubmit={handleSubmit}
//             className="grid gap-5"
//           >
//             {/* Basic Information */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
//                   <FiPackage size={19} />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold text-gray-900 dark:text-white">
//                     {t("editProduct.basicInfo")}
//                   </h3>
//                   <p className="text-xs text-gray-400">
//                     {t("editProduct.basicInfoDescription")}
//                   </p>
//                 </div>
//               </div>

//               <div className="grid gap-4">
//                 <div>
//                   <label htmlFor="name" className={labelClass}>
//                     {t("editProduct.productName")}
//                   </label>

//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     value={data.name}
//                     onChange={handleChange}
//                     placeholder={t("editProduct.namePlaceholder")}
//                     required
//                     className={fieldClass}
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="description"
//                     className={labelClass}
//                   >
//                     {t("editProduct.description")}
//                   </label>

//                   <textarea
//                     id="description"
//                     name="description"
//                     value={data.description}
//                     onChange={handleChange}
//                     placeholder={t("editProduct.descriptionPlaceholder")}
//                     required
//                     rows={4}
//                     className={`${fieldClass} resize-none`}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Product Images */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
//               <div className="mb-4 flex items-center gap-3">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
//                   <FiImage size={19} />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold text-gray-900 dark:text-white">
//                     {t("editProduct.images")}
//                   </h3>
//                   <p className="text-xs text-gray-400">
//                     {t("editProduct.imagesDescription")}
//                   </p>
//                 </div>
//               </div>

//               <label
//                 htmlFor="productImage"
//                 className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-5 text-center transition-all hover:border-green-500 hover:bg-green-50/50 dark:border-neutral-700 dark:bg-neutral-800/50 dark:hover:border-blue-500 dark:hover:bg-blue-500/5"
//               >
//                 {imageLoading ? (
//                   <Loading />
//                 ) : (
//                   <>
//                     <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
//                       <FaCloudUploadAlt size={27} />
//                     </div>

//                     <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
//                       {t("editProduct.uploadImage")}
//                     </p>

//                     <p className="mt-1 text-xs text-gray-400">
//                       {t("editProduct.uploadHint")}
//                     </p>
//                   </>
//                 )}

//                 <input
//                   type="file"
//                   id="productImage"
//                   className="hidden"
//                   onChange={handleUploadImage}
//                   accept="image/*"
//                   disabled={imageLoading}
//                 />
//               </label>

//               {data.image.length > 0 && (
//                 <div className="mt-4">
//                   <p className="mb-3 text-xs font-semibold text-gray-500 dark:text-gray-400">
//                     {t("editProduct.uploadedImages", {
//                       count: data.image.length,
//                     })}
//                   </p>

//                   <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
//                     {data.image.map((img, index) => (
//                       <div
//                         key={img + index}
//                         className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-neutral-700 dark:bg-neutral-800"
//                       >
//                         <img
//                           src={img}
//                           alt={t("editProduct.imageAlt")}
//                           className="h-full w-full cursor-pointer rounded-lg object-contain"
//                           onClick={() => setViewImageURL(img)}
//                         />

//                         <button
//                           type="button"
//                           onClick={() => handleDeleteImage(index)}
//                           aria-label={t("editProduct.deleteImage")}
//                           className="absolute end-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-red-500 text-white opacity-100 shadow-sm transition-all hover:bg-red-600 sm:opacity-0 sm:group-hover:opacity-100"
//                         >
//                           <MdDeleteOutline size={18} />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Categories */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
//                   <FiLayers size={19} />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold text-gray-900 dark:text-white">
//                     {t("editProduct.categories")}
//                   </h3>
//                   <p className="text-xs text-gray-400">
//                     {t("editProduct.categoriesDescription")}
//                   </p>
//                 </div>
//               </div>

//               <div className="grid gap-5">
//                 {/* Category */}
//                 <div>
//                   <label
//                     htmlFor="category"
//                     className={labelClass}
//                   >
//                     {t("editProduct.category")}
//                   </label>

//                   <select
//                     id="category"
//                     value={selectCategory}
//                     onChange={handleSelectCategory}
//                     className={fieldClass}
//                   >
//                     <option value="">
//                       {t("editProduct.selectCategory")}
//                     </option>

//                     {allCategory
//                       .filter(
//                         (category) =>
//                           !data.category.some(
//                             (item) => item._id === category._id
//                           )
//                       )
//                       .map((category) => (
//                         <option
//                           key={category._id}
//                           value={category._id}
//                         >
//                           {getLocalizedName(category)}
//                         </option>
//                       ))}
//                   </select>

//                   <div className="mt-3 flex flex-wrap gap-2">
//                     {data.category.map((category, index) => (
//                       <div
//                         key={category._id || index}
//                         className="flex items-center gap-2 rounded-lg border border-green-100 bg-green-50 py-1.5 pe-2 ps-3 text-sm font-medium text-green-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
//                       >
//                         <span>{getLocalizedName(category)}</span>

//                         <button
//                           type="button"
//                           onClick={() =>
//                             handleRemoveCategory(category._id)
//                           }
//                           aria-label={t("editProduct.removeCategory")}
//                           className="cursor-pointer rounded-md p-0.5 transition-colors hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400"
//                         >
//                           <FiX size={16} />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Subcategory */}
//                 <div>
//                   <label
//                     htmlFor="subCategory"
//                     className={labelClass}
//                   >
//                     {t("editProduct.subCategory")}
//                   </label>

//                   <select
//                     id="subCategory"
//                     value={selectSubCategory}
//                     onChange={handleSelectSubCategory}
//                     className={fieldClass}
//                   >
//                     <option value="">
//                       {t("editProduct.selectSubCategory")}
//                     </option>

//                     {allSubCategory
//                       .filter(
//                         (subCategory) =>
//                           !data.subCategory.some(
//                             (item) => item._id === subCategory._id
//                           )
//                       )
//                       .map((subCategory) => (
//                         <option
//                           key={subCategory._id}
//                           value={subCategory._id}
//                         >
//                           {getLocalizedName(subCategory)}
//                         </option>
//                       ))}
//                   </select>

//                   <div className="mt-3 flex flex-wrap gap-2">
//                     {data.subCategory.map((subCategory, index) => (
//                       <div
//                         key={subCategory._id || index}
//                         className="flex items-center gap-2 rounded-lg border border-green-100 bg-green-50 py-1.5 pe-2 ps-3 text-sm font-medium text-green-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
//                       >
//                         <span>{getLocalizedName(subCategory)}</span>

//                         <button
//                           type="button"
//                           onClick={() =>
//                             handleRemoveSubCategory(subCategory._id)
//                           }
//                           aria-label={t("editProduct.removeSubCategory")}
//                           className="cursor-pointer rounded-md p-0.5 transition-colors hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400"
//                         >
//                           <FiX size={16} />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Pricing & Inventory */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
//                   <FiDollarSign size={19} />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold text-gray-900 dark:text-white">
//                     {t("editProduct.pricingInventory")}
//                   </h3>
//                   <p className="text-xs text-gray-400">
//                     {t("editProduct.pricingDescription")}
//                   </p>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label htmlFor="unit" className={labelClass}>
//                     {t("editProduct.unit")}
//                   </label>

//                   <input
//                     type="text"
//                     id="unit"
//                     name="unit"
//                     value={data.unit}
//                     onChange={handleChange}
//                     placeholder={t("editProduct.unitPlaceholder")}
//                     required
//                     className={fieldClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="stock" className={labelClass}>
//                     {t("editProduct.stock")}
//                   </label>

//                   <input
//                     type="number"
//                     id="stock"
//                     name="stock"
//                     value={data.stock}
//                     onChange={handleChange}
//                     placeholder={t("editProduct.stockPlaceholder")}
//                     required
//                     className={fieldClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="price" className={labelClass}>
//                     {t("editProduct.price")}
//                   </label>

//                   <div className="relative">
//                     <FiDollarSign className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="number"
//                       id="price"
//                       name="price"
//                       value={data.price}
//                       onChange={handleChange}
//                       placeholder={t("editProduct.pricePlaceholder")}
//                       required
//                       className={`${fieldClass} ps-10`}
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="discount" className={labelClass}>
//                     {t("editProduct.discount")}
//                   </label>

//                   <div className="relative">
//                     <FiPercent className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="number"
//                       id="discount"
//                       name="discount"
//                       value={data.discount}
//                       onChange={handleChange}
//                       placeholder={t("editProduct.discountPlaceholder")}
//                       required
//                       className={`${fieldClass} ps-10`}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Additional Details */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
//                   <FiTag size={19} />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold text-gray-900 dark:text-white">
//                     {t("editProduct.additionalDetails")}
//                   </h3>
//                   <p className="text-xs text-gray-400">
//                     {t("editProduct.additionalDetailsDescription")}
//                   </p>
//                 </div>
//               </div>

//               <div className="grid gap-4">
//                 {Object.keys(data.more_details || {}).map((key) => (
//                   <div key={key}>
//                     <label
//                       htmlFor={`detail-${key}`}
//                       className={labelClass}
//                     >
//                       {key}
//                     </label>

//                     <input
//                       type="text"
//                       id={`detail-${key}`}
//                       value={data.more_details[key]}
//                       onChange={(e) =>
//                         handleMoreDetailsChange(key, e.target.value)
//                       }
//                       required
//                       className={fieldClass}
//                     />
//                   </div>
//                 ))}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setOpenAddField(true)}
//                 className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-green-400 bg-green-50/50 px-4 py-3 text-sm font-semibold text-green-700 transition-all hover:bg-green-50 dark:border-blue-500/50 dark:bg-blue-500/5 dark:text-blue-400 dark:hover:bg-blue-500/10"
//               >
//                 <FiPlus size={18} />
//                 {t("editProduct.addField")}
//               </button>
//             </div>

//             {/* Submit */}
//             <div className="flex flex-col-reverse gap-3 pb-2 sm:flex-row sm:justify-end">
//               <button
//                 type="button"
//                 onClick={close}
//                 className="cursor-pointer rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition-all hover:bg-gray-100 dark:border-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-800"
//               >
//                 {t("editProduct.cancel")}
//               </button>

//               <button
//                 type="submit"
//                 disabled={submitting || imageLoading}
//                 className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-green-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-700"
//               >
//                 <FiSave size={18} />
//                 {submitting
//                   ? t("editProduct.updating")
//                   : t("editProduct.update")}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* Image Preview */}
//       {viewImageURL && (
//         <ViewImage
//           url={viewImageURL}
//           close={() => setViewImageURL("")}
//         />
//       )}

//       {/* Add Additional Field */}
//       {openAddField && (
//         <AddFieldComponent
//           value={fieldName}
//           onChange={(e) => setFieldName(e.target.value)}
//           submit={handleAddField}
//           close={() => {
//             setOpenAddField(false);
//             setFieldName("");
//           }}
//         />
//       )}
//     </section>
//   );
// };

// export default EditProductAdmin;








import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import { FaCloudUploadAlt } from "react-icons/fa";
import {
  FiPackage,
  FiTag,
  FiLayers,
  FiDollarSign,
  FiPercent,
  FiPlus,
  FiX,
  FiImage,
  FiSave,
} from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { IoClose } from "react-icons/io5";

import uploadImage from "../utils/UploadImage";
import Loading from "../components/Loading";
import ViewImage from "../components/ViewImage";
import AddFieldComponent from "../components/AddFieldComponent";
import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import toast from "react-hot-toast";

const EditProductAdmin = ({
  close,
  data: propsData,
  fetchProductData,
}) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const allCategory = useSelector(
    (state) => state.product.allCategory || []
  );

  const allSubCategory = useSelector(
    (state) => state.product.allSubCategory || []
  );

  const [data, setData] = useState({
    _id: propsData?._id || "",
    name: propsData?.name || "",
    image: Array.isArray(propsData?.image) ? propsData.image : [],
    category: Array.isArray(propsData?.category)
      ? propsData.category
      : [],
    subCategory: Array.isArray(propsData?.subCategory)
      ? propsData.subCategory
      : [],
    unit: propsData?.unit || "",
    stock: propsData?.stock ?? "",
    price: propsData?.price ?? "",
    discount: propsData?.discount ?? "",
    description: propsData?.description || "",
    more_details: propsData?.more_details || {},
  });

  const [imageLoading, setImageLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [viewImageURL, setViewImageURL] = useState("");
  const [selectCategory, setSelectCategory] = useState("");
  const [selectSubCategory, setSelectSubCategory] = useState("");
  const [openAddField, setOpenAddField] = useState(false);
  const [fieldName, setFieldName] = useState("");

  const fieldClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200";

  const getLocalizedName = (item) => {
    if (!item) return "";

    if (isArabic) {
      return item.nameAr || item.name;
    }

    return item.nameEn || item.name;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload product image
  const handleUploadImage = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setImageLoading(true);

      const response = await uploadImage(file);
      const imageUrl = response?.data?.data?.url;

      if (!imageUrl) {
        throw new Error("UPLOAD_FAILED");
      }

      setData((prev) => ({
        ...prev,
        image: [...prev.image, imageUrl],
      }));

      toast.success(t("editProduct.imageUploadSuccess"));
    } catch (error) {
      console.error("Product image upload error:", error);
      toast.error(t("editProduct.imageUploadError"));
    } finally {
      setImageLoading(false);
      e.target.value = "";
    }
  };

  // Remove product image
  const handleDeleteImage = (index) => {
    setData((prev) => ({
      ...prev,
      image: prev.image.filter((_, i) => i !== index),
    }));
  };

  // Add category
  const handleSelectCategory = (e) => {
    const value = e.target.value;

    if (!value) return;

    const category = allCategory.find(
      (item) => item._id === value
    );

    if (!category) return;

    setData((prev) => {
      const alreadyExists = prev.category.some(
        (item) => item._id === category._id
      );

      if (alreadyExists) return prev;

      return {
        ...prev,
        category: [...prev.category, category],
      };
    });

    setSelectCategory("");
  };

  // Remove category
  const handleRemoveCategory = (id) => {
    setData((prev) => ({
      ...prev,
      category: prev.category.filter(
        (item) => item._id !== id
      ),
    }));
  };

  // Add subcategory
  const handleSelectSubCategory = (e) => {
    const value = e.target.value;

    if (!value) return;

    const subCategory = allSubCategory.find(
      (item) => item._id === value
    );

    if (!subCategory) return;

    setData((prev) => {
      const alreadyExists = prev.subCategory.some(
        (item) => item._id === subCategory._id
      );

      if (alreadyExists) return prev;

      return {
        ...prev,
        subCategory: [...prev.subCategory, subCategory],
      };
    });

    setSelectSubCategory("");
  };

  // Remove subcategory
  const handleRemoveSubCategory = (id) => {
    setData((prev) => ({
      ...prev,
      subCategory: prev.subCategory.filter(
        (item) => item._id !== id
      ),
    }));
  };

  // Add additional field
  const handleAddField = () => {
    const trimmedName = fieldName.trim();

    if (!trimmedName) return;

    if (
      Object.prototype.hasOwnProperty.call(
        data.more_details,
        trimmedName
      )
    ) {
      toast.error(t("editProduct.fieldAlreadyExists"));
      return;
    }

    setData((prev) => ({
      ...prev,
      more_details: {
        ...prev.more_details,
        [trimmedName]: "",
      },
    }));

    setFieldName("");
    setOpenAddField(false);
  };

  // Update additional field value
  const handleMoreDetailsChange = (key, value) => {
    setData((prev) => ({
      ...prev,
      more_details: {
        ...prev.more_details,
        [key]: value,
      },
    }));
  };

  // Submit updated product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name.trim()) {
      toast.error(t("editProduct.nameRequired"));
      return;
    }

    if (!data.description.trim()) {
      toast.error(t("editProduct.descriptionRequired"));
      return;
    }

    if (data.image.length === 0) {
      toast.error(t("editProduct.imageRequired"));
      return;
    }

    try {
      setSubmitting(true);

      const response = await Axios({
        ...SummaryApi.updateProductDetails,
        data: {
          ...data,
          name: data.name.trim(),
          description: data.description.trim(),
        },
      });

      const responseData = response?.data;

      if (responseData?.success) {
        toast.success(t("editProduct.updateSuccess"));

        if (fetchProductData) {
          await fetchProductData();
        }

        if (close) {
          close();
        }
      } else {
        toast.error(t("editProduct.updateError"));
      }
    } catch (error) {
      console.error("Update product error:", error);
      toast.error(t("editProduct.updateError"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-busy={submitting || imageLoading}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        data-aos="zoom-in"
        data-aos-duration="250"
        className="flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FiPackage size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
                {t("editProduct.title")}
              </h2>

              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {t("editProduct.subtitle")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => close?.()}
            disabled={submitting || imageLoading}
            aria-label={t("editProduct.close")}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-gray-400 transition-all hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-red-500/10"
          >
            <IoClose size={23} />
          </button>
        </div>

        {/* Form Content */}
        <div className="scrollcarCustome flex-1 overflow-y-auto p-4 sm:p-6">
          <form onSubmit={handleSubmit} className="grid gap-5">

            {/* Basic Information */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <FiPackage size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    {t("editProduct.basicInfo")}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {t("editProduct.basicInfoDescription")}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    {t("editProduct.productName")}
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    dir="auto"
                    value={data.name}
                    onChange={handleChange}
                    placeholder={t("editProduct.namePlaceholder")}
                    required
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="description" className={labelClass}>
                    {t("editProduct.description")}
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    dir="auto"
                    value={data.description}
                    onChange={handleChange}
                    placeholder={t("editProduct.descriptionPlaceholder")}
                    required
                    rows={4}
                    className={`${fieldClass} resize-none`}
                  />
                </div>
              </div>
            </div>

            {/* Product Images */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <FiImage size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    {t("editProduct.images")}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {t("editProduct.imagesDescription")}
                  </p>
                </div>
              </div>

              <label
                htmlFor="productImage"
                className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-5 text-center transition-all hover:border-green-500 hover:bg-green-50/50 dark:border-neutral-700 dark:bg-neutral-800/50 dark:hover:border-blue-500 dark:hover:bg-blue-500/5"
              >
                {imageLoading ? (
                  <Loading />
                ) : (
                  <>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <FaCloudUploadAlt size={27} />
                    </div>

                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                      {t("editProduct.uploadImage")}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {t("editProduct.uploadHint")}
                    </p>
                  </>
                )}

                <input
                  type="file"
                  id="productImage"
                  className="hidden"
                  onChange={handleUploadImage}
                  accept="image/*"
                  disabled={imageLoading || submitting}
                />
              </label>

              {data.image.length > 0 && (
                <div className="mt-4">
                  <p className="mb-3 text-xs font-semibold text-gray-500 dark:text-gray-400">
                    {t("editProduct.uploadedImages", {
                      count: data.image.length,
                    })}
                  </p>

                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
                    {data.image.map((img, index) => (
                      <div
                        key={img + index}
                        className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-neutral-700 dark:bg-neutral-800"
                      >
                        <img
                          src={img}
                          alt={t("editProduct.imageAlt")}
                          className="h-full w-full cursor-pointer rounded-lg object-contain"
                          onClick={() => setViewImageURL(img)}
                        />

                        <button
                          type="button"
                          onClick={() => handleDeleteImage(index)}
                          aria-label={t("editProduct.deleteImage")}
                          className="absolute end-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-red-500 text-white opacity-100 shadow-sm transition-all hover:bg-red-600 sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <MdDeleteOutline size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Categories */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <FiLayers size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    {t("editProduct.categories")}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {t("editProduct.categoriesDescription")}
                  </p>
                </div>
              </div>

              <div className="grid gap-5">
                {/* Category */}
                <div>
                  <label htmlFor="category" className={labelClass}>
                    {t("editProduct.category")}
                  </label>

                  <select
                    id="category"
                    value={selectCategory}
                    onChange={handleSelectCategory}
                    className={fieldClass}
                  >
                    <option value="">
                      {t("editProduct.selectCategory")}
                    </option>

                    {allCategory
                      .filter(
                        (category) =>
                          !data.category.some(
                            (item) => item._id === category._id
                          )
                      )
                      .map((category) => (
                        <option key={category._id} value={category._id}>
                          {getLocalizedName(category)}
                        </option>
                      ))}
                  </select>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {data.category.map((category, index) => (
                      <div
                        key={category._id || index}
                        className="flex items-center gap-2 rounded-lg border border-green-100 bg-green-50 py-1.5 pe-2 ps-3 text-sm font-medium text-green-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
                      >
                        <span>{getLocalizedName(category)}</span>

                        <button
                          type="button"
                          onClick={() => handleRemoveCategory(category._id)}
                          aria-label={t("editProduct.removeCategory")}
                          className="cursor-pointer rounded-md p-0.5 transition-colors hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400"
                        >
                          <FiX size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subcategory */}
                <div>
                  <label htmlFor="subCategory" className={labelClass}>
                    {t("editProduct.subCategory")}
                  </label>

                  <select
                    id="subCategory"
                    value={selectSubCategory}
                    onChange={handleSelectSubCategory}
                    className={fieldClass}
                  >
                    <option value="">
                      {t("editProduct.selectSubCategory")}
                    </option>

                    {allSubCategory
                      .filter(
                        (subCategory) =>
                          !data.subCategory.some(
                            (item) => item._id === subCategory._id
                          )
                      )
                      .map((subCategory) => (
                        <option
                          key={subCategory._id}
                          value={subCategory._id}
                        >
                          {getLocalizedName(subCategory)}
                        </option>
                      ))}
                  </select>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {data.subCategory.map((subCategory, index) => (
                      <div
                        key={subCategory._id || index}
                        className="flex items-center gap-2 rounded-lg border border-green-100 bg-green-50 py-1.5 pe-2 ps-3 text-sm font-medium text-green-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
                      >
                        <span>{getLocalizedName(subCategory)}</span>

                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveSubCategory(subCategory._id)
                          }
                          aria-label={t("editProduct.removeSubCategory")}
                          className="cursor-pointer rounded-md p-0.5 transition-colors hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400"
                        >
                          <FiX size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing & Inventory */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <FiDollarSign size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    {t("editProduct.pricingInventory")}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {t("editProduct.pricingDescription")}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="unit" className={labelClass}>
                    {t("editProduct.unit")}
                  </label>

                  <input
                    type="text"
                    id="unit"
                    name="unit"
                    value={data.unit}
                    onChange={handleChange}
                    placeholder={t("editProduct.unitPlaceholder")}
                    required
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="stock" className={labelClass}>
                    {t("editProduct.stock")}
                  </label>

                  <input
                    type="number"
                    id="stock"
                    name="stock"
                    min="0"
                    value={data.stock}
                    onChange={handleChange}
                    placeholder={t("editProduct.stockPlaceholder")}
                    required
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="price" className={labelClass}>
                    {t("editProduct.price")}
                  </label>

                  <div className="relative">
                    <FiDollarSign className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="number"
                      id="price"
                      name="price"
                      min="0"
                      value={data.price}
                      onChange={handleChange}
                      placeholder={t("editProduct.pricePlaceholder")}
                      required
                      className={`${fieldClass} ps-10`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="discount" className={labelClass}>
                    {t("editProduct.discount")}
                  </label>

                  <div className="relative">
                    <FiPercent className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="number"
                      id="discount"
                      name="discount"
                      min="0"
                      max="100"
                      value={data.discount}
                      onChange={handleChange}
                      placeholder={t("editProduct.discountPlaceholder")}
                      required
                      className={`${fieldClass} ps-10`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <FiTag size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    {t("editProduct.additionalDetails")}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {t("editProduct.additionalDetailsDescription")}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                {Object.keys(data.more_details || {}).map((key) => (
                  <div key={key}>
                    <label
                      htmlFor={`detail-${key}`}
                      className={labelClass}
                    >
                      {key}
                    </label>

                    <input
                      type="text"
                      id={`detail-${key}`}
                      dir="auto"
                      value={data.more_details[key]}
                      onChange={(e) =>
                        handleMoreDetailsChange(key, e.target.value)
                      }
                      required
                      className={fieldClass}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setOpenAddField(true)}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-green-400 bg-green-50/50 px-4 py-3 text-sm font-semibold text-green-700 transition-all hover:bg-green-50 dark:border-blue-500/50 dark:bg-blue-500/5 dark:text-blue-400 dark:hover:bg-blue-500/10"
              >
                <FiPlus size={18} />
                {t("editProduct.addField")}
              </button>
            </div>

            {/* Submit */}
            <div className="flex flex-col-reverse gap-3 pb-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => close?.()}
                disabled={submitting || imageLoading}
                className="cursor-pointer rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition-all hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-800"
              >
                {t("editProduct.cancel")}
              </button>

              <button
                type="submit"
                disabled={submitting || imageLoading}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-green-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <FiSave size={18} />
                {submitting
                  ? t("editProduct.updating")
                  : t("editProduct.update")}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Image Preview */}
      {viewImageURL && (
        <ViewImage
          url={viewImageURL}
          close={() => setViewImageURL("")}
        />
      )}

      {/* Add Additional Field */}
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

export default EditProductAdmin;
