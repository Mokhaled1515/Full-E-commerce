
// import React, { useState } from "react";
// import { IoClose } from "react-icons/io5";
// import {
//   FiTag,
//   FiImage,
//   FiUpload,
//   FiPlus,
// } from "react-icons/fi";
// import uploadImage from "../utils/UploadImage";
// import Axios from "../utils/Axios";
// import SummaryApi from "./Common/SummerCommon";
// import toast from "react-hot-toast";
// import AxiosToastError from "../utils/AxiosToatsError";

// const UploadCategoryModel = ({ close, fetchData, onCategoryAdded }) => {
//   const [data, setData] = useState({
//     name: "",
//     image: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleOnChange = (e) => {
//     const { name, value } = e.target;

//     setData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Upload Category Image
//   const handleUploadCategoryImage = async (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     try {
//       setLoading(true);

//       const response = await uploadImage(file);
//       const imageUrl = response?.data?.data?.url;

//       if (!imageUrl) {
//         toast.error("Image upload failed. Please try again.");
//         return;
//       }

//       setData((prev) => ({
//         ...prev,
//         image: imageUrl,
//       }));

//       toast.success("Image uploaded successfully");
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setLoading(false);
//       e.target.value = "";
//     }
//   };

//   // Add Category
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!data.name.trim()) {
//       toast.error("Please enter category name");
//       return;
//     }

//     if (!data.image) {
//       toast.error("Please upload category image");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await Axios({
//         ...SummaryApi.addCategory,
//         data: {
//           name: data.name.trim(),
//           image: data.image,
//         },
//       });

//       const responseData = response?.data;

//       // Backend currently returns "succuss"
//       // if (responseData?.success || responseData?.succuss) {
//       //   toast.success(
//       //     responseData.message || "Category added successfully"
//       //   );

//       //   if (fetchData) {
//       //     await fetchData();
//       //   }

//       //   if (close) {
//       //     close();
//       //   }
//       if (responseData?.success || responseData?.succuss) {
//         toast.success(
//           responseData.message || "Category added successfully"
//         );

//         // Add the new category immediately to the page
//         const newCategory =
//           responseData?.data?.category ||
//           responseData?.data;

//         if (newCategory?._id) {
//           onCategoryAdded?.(newCategory);
//         }

//         close?.();

//         // Sync categories with the server
//         if (fetchData) {
//           await fetchData();
//         }

//       } else {
//         toast.error(
//           responseData?.message || "Unable to add category"
//         );
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto">

//       <div className="relative my-auto w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-gray-800 dark:text-white shadow-2xl">

//         {/* Header */}
//         <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-4">

//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 dark:bg-blue-500/10">
//               <FiTag className="text-xl text-green-600 dark:text-blue-400" />
//             </div>

//             <div>
//               <h2 className="font-bold text-base sm:text-lg">
//                 Add Category
//               </h2>

//               <p className="text-xs text-gray-500 dark:text-gray-400">
//                 Create a new category with its image
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={close}
//             className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10 transition-colors"
//           >
//             <IoClose size={23} />
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="grid gap-5 p-5">

//           {/* Category Name */}
//           <div className="grid gap-2">
//             <label
//               htmlFor="categoryName"
//               className="text-sm font-semibold text-gray-700 dark:text-gray-200"
//             >
//               Category Name
//             </label>

//             <input
//               type="text"
//               id="categoryName"
//               name="name"
//               placeholder="Enter category name"
//               value={data.name}
//               onChange={handleOnChange}
//               className="w-full rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 px-4 py-3 text-sm outline-none transition-all focus:border-green-500 focus:ring-2 focus:ring-green-500/10 dark:focus:border-blue-500"
//             />
//           </div>

//           {/* Category Image */}
//           <div className="grid gap-2">
//             <div>
//               <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
//                 Category Image
//               </h3>

//               <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//                 Upload an image to represent this category
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row items-center gap-4 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800/60 p-4">

//               {/* Image Preview */}
//               <div className="flex h-36 w-full sm:w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">

//                 {data.image ? (
//                   <img
//                     src={data.image}
//                     alt={data.name || "Category"}
//                     className="h-full w-full object-contain p-2"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center gap-2 text-gray-400">
//                     <FiImage size={35} />
//                     <span className="text-xs">No Image</span>
//                   </div>
//                 )}

//               </div>

//               {/* Upload Button */}
//               <div className="flex w-full flex-col items-center sm:items-start gap-2">

//                 <label
//                   htmlFor="uploadCategoryImage"
//                   className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all
//                     ${!data.name.trim() || loading
//                       ? "cursor-not-allowed border-gray-200 bg-gray-200 text-gray-400 dark:border-neutral-700 dark:bg-neutral-700"
//                       : "cursor-pointer border-green-200 bg-green-50 text-green-700 hover:bg-green-100 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
//                     }`}
//                 >
//                   <FiUpload size={17} />
//                   {loading ? "Uploading..." : "Choose Image"}
//                 </label>

//                 <input
//                   type="file"
//                   id="uploadCategoryImage"
//                   accept="image/*"
//                   disabled={!data.name.trim() || loading}
//                   onChange={handleUploadCategoryImage}
//                   className="hidden"
//                 />

//                 <p className="text-xs text-gray-500 dark:text-gray-400 text-center sm:text-left">
//                   Supported formats: JPG, PNG, WEBP
//                 </p>

//               </div>
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-gray-100 dark:border-neutral-800 pt-4">

//             <button
//               type="button"
//               onClick={close}
//               disabled={loading}
//               className="rounded-xl cursor-pointer border border-gray-200 dark:border-neutral-700 px-5 py-3 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors disabled:opacity-50"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={loading || !data.name.trim() || !data.image}
//               className="inline-flex items-center cursor-pointer justify-center gap-2 rounded-xl bg-green-600 dark:bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 dark:hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               <FiPlus size={18} />
//               {loading ? "Adding..." : "Add Category"}
//             </button>

//           </div>

//         </form>
//       </div>
//     </section>
//   );
// };

// export default UploadCategoryModel;




import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { IoClose } from "react-icons/io5";
import {
  FiTag,
  FiImage,
  FiUpload,
  FiPlus,
} from "react-icons/fi";

import uploadImage from "../utils/UploadImage";
import Axios from "../utils/Axios";
import SummaryApi from "./Common/SummerCommon";
import toast from "react-hot-toast";

const UploadCategoryModel = ({
  close,
  fetchData,
  onCategoryAdded,
}) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [data, setData] = useState({
    name: "",
    image: "",
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload Category Image
  const handleUploadCategoryImage = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);

      const response = await uploadImage(file);
      const imageUrl = response?.data?.data?.url;

      if (!imageUrl) {
        toast.error(t("uploadCategory.imageUploadError"));
        return;
      }

      setData((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      toast.success(t("uploadCategory.imageUploadSuccess"));
    } catch (error) {
      console.error("Category image upload error:", error);
      toast.error(t("uploadCategory.imageUploadError"));
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Add Category
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name.trim()) {
      toast.error(t("uploadCategory.nameRequired"));
      return;
    }

    if (!data.image) {
      toast.error(t("uploadCategory.imageRequired"));
      return;
    }

    if (submitting || uploading) return;

    try {
      setSubmitting(true);

      const response = await Axios({
        ...SummaryApi.addCategory,
        data: {
          name: data.name.trim(),
          image: data.image,
        },
      });

      const responseData = response?.data;

      // Support both success and the existing backend spelling
      if (responseData?.success || responseData?.succuss) {
        toast.success(t("uploadCategory.addSuccess"));

        const newCategory =
          responseData?.data?.category ||
          responseData?.data;

        // Add the new category immediately to the page
        if (newCategory?._id) {
          onCategoryAdded?.(newCategory);
        }

        close?.();

        // Refresh categories from the server
        if (fetchData) {
          try {
            await fetchData();
          } catch (error) {
            console.error("Category refresh error:", error);
          }
        }
      } else {
        toast.error(t("uploadCategory.addError"));
      }
    } catch (error) {
      console.error("Add category error:", error);
      toast.error(t("uploadCategory.addError"));
    } finally {
      setSubmitting(false);
    }
  };

  const isBusy = uploading || submitting;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
    >
      <div className="relative my-auto w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-gray-800 dark:text-white shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-4">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 dark:bg-blue-500/10">
              <FiTag className="text-xl text-green-600 dark:text-blue-400" />
            </div>

            <div>
              <h2 className="font-bold text-base sm:text-lg">
                {t("uploadCategory.title")}
              </h2>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {t("uploadCategory.description")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            disabled={isBusy}
            aria-label={t("uploadCategory.close")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <IoClose size={23} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid gap-5 p-5">

          {/* Category Name */}
          <div className="grid gap-2">
            <label
              htmlFor="categoryName"
              className="text-sm font-semibold text-gray-700 dark:text-gray-200"
            >
              {t("uploadCategory.categoryName")}
            </label>

            <input
              type="text"
              id="categoryName"
              name="name"
              placeholder={t("uploadCategory.namePlaceholder")}
              value={data.name}
              onChange={handleOnChange}
              disabled={isBusy}
              dir="auto"
              className="w-full rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 px-4 py-3 text-sm text-gray-800 dark:text-white outline-none transition-all focus:border-green-500 focus:ring-2 focus:ring-green-500/10 dark:focus:border-blue-500 disabled:opacity-60"
            />
          </div>

          {/* Category Image */}
          <div className="grid gap-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                {t("uploadCategory.image")}
              </h3>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t("uploadCategory.imageDescription")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800/60 p-4">

              {/* Image Preview */}
              <div className="flex h-36 w-full sm:w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">

                {data.image ? (
                  <img
                    src={data.image}
                    alt={data.name || t("uploadCategory.imageAlt")}
                    className="h-full w-full object-contain p-2"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <FiImage size={35} />
                    <span className="text-xs">
                      {t("uploadCategory.noImage")}
                    </span>
                  </div>
                )}

              </div>

              {/* Upload Button */}
              <div className="flex w-full flex-col items-center sm:items-start gap-2">

                <label
                  htmlFor="uploadCategoryImage"
                  className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all ${
                    !data.name.trim() || isBusy
                      ? "cursor-not-allowed border-gray-200 bg-gray-200 text-gray-400 dark:border-neutral-700 dark:bg-neutral-700"
                      : "cursor-pointer border-green-200 bg-green-50 text-green-700 hover:bg-green-100 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
                  }`}
                >
                  <FiUpload size={17} />
                  {uploading
                    ? t("uploadCategory.uploading")
                    : t("uploadCategory.chooseImage")}
                </label>

                <input
                  type="file"
                  id="uploadCategoryImage"
                  accept="image/jpeg,image/png,image/webp"
                  disabled={!data.name.trim() || isBusy}
                  onChange={handleUploadCategoryImage}
                  className="hidden"
                />

                <p className="text-xs text-gray-500 dark:text-gray-400 text-center sm:text-start">
                  {t("uploadCategory.supportedFormats")}
                </p>

              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-gray-100 dark:border-neutral-800 pt-4">

            <button
              type="button"
              onClick={close}
              disabled={isBusy}
              className="rounded-xl cursor-pointer border border-gray-200 dark:border-neutral-700 px-5 py-3 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t("uploadCategory.cancel")}
            </button>

            <button
              type="submit"
              disabled={isBusy || !data.name.trim() || !data.image}
              className="inline-flex items-center cursor-pointer justify-center gap-2 rounded-xl bg-green-600 dark:bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 dark:hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiPlus size={18} />

              {submitting
                ? t("uploadCategory.adding")
                : t("uploadCategory.addCategory")}
            </button>

          </div>
        </form>
      </div>
    </section>
  );
};

export default UploadCategoryModel;
