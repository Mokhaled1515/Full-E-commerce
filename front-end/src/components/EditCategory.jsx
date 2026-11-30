
// import React, { useState } from "react";
// import { useTranslation } from "react-i18next";
// import { IoClose } from "react-icons/io5";
// import {
//   FiTag,
//   FiImage,
//   FiUpload,
//   FiSave,
// } from "react-icons/fi";

// import uploadImage from "../utils/UploadImage";
// import Axios from "../utils/Axios";
// import SummaryApi from "./Common/SummerCommon";
// import toast from "react-hot-toast";
// import AxiosToastError from "../utils/AxiosToatsError";

// const EditCategory = ({ close, fetchData, data: categoryData }) => {
//   const { t, i18n } = useTranslation();
//   const isArabic = i18n.language?.startsWith("ar");

//   const [data, setData] = useState({
//     _id: categoryData?._id || "",
//     name: categoryData?.name || "",
//     image: categoryData?.image || "",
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
//         toast.error(t("editCategory.imageUploadError"));
//         return;
//       }

//       setData((prev) => ({
//         ...prev,
//         image: imageUrl,
//       }));

//       toast.success(t("editCategory.imageUploadSuccess"));
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setLoading(false);
//       e.target.value = "";
//     }
//   };

//   // Update Category
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!data.name.trim()) {
//       toast.error(t("editCategory.nameRequired"));
//       return;
//     }

//     if (!data.image) {
//       toast.error(t("editCategory.imageRequired"));
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await Axios({
//         ...SummaryApi.updateCategory,
//         data: {
//           ...data,
//           name: data.name.trim(),
//         },
//       });

//       const responseData = response?.data;

//       if (responseData?.success || responseData?.succuss) {
//         toast.success(
//           responseData.message || t("editCategory.updateSuccess")
//         );

//         if (fetchData) {
//           await fetchData();
//         }

//         if (close) {
//           close();
//         }
//       } else {
//         toast.error(
//           responseData?.message || t("editCategory.updateError")
//         );
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section
//       dir={isArabic ? "rtl" : "ltr"}
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
//     >
//       <div className="relative my-auto w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-gray-800 dark:text-white shadow-2xl">

//         {/* Header */}
//         <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-4">
//           <div className="flex items-center gap-3 min-w-0">
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 dark:bg-blue-500/10">
//               <FiTag className="text-xl text-green-600 dark:text-blue-400" />
//             </div>

//             <div className="min-w-0">
//               <h2 className="font-bold text-base sm:text-lg text-gray-800 dark:text-white">
//                 {t("editCategory.title")}
//               </h2>

//               <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
//                 {t("editCategory.description")}
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => close?.()}
//             disabled={loading}
//             aria-label={t("editCategory.close")}
//             className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-50"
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
//               {t("editCategory.categoryName")}
//             </label>

//             <input
//               type="text"
//               id="categoryName"
//               name="name"
//               placeholder={t("editCategory.namePlaceholder")}
//               value={data.name}
//               onChange={handleOnChange}
//               disabled={loading}
//               className="w-full rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 px-4 py-3 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-all focus:border-green-500 focus:ring-2 focus:ring-green-500/10 dark:focus:border-blue-500 disabled:opacity-60"
//             />
//           </div>

//           {/* Category Image */}
//           <div className="grid gap-2">
//             <div>
//               <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
//                 {t("editCategory.categoryImage")}
//               </h3>

//               <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//                 {t("editCategory.imageDescription")}
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row items-center gap-4 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800/60 p-4">

//               {/* Image Preview */}
//               <div className="flex h-36 w-full sm:w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
//                 {data.image ? (
//                   <img
//                     src={data.image}
//                     alt={data.name || t("editCategory.category")}
//                     className="h-full w-full object-contain p-2"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center gap-2 text-gray-400">
//                     <FiImage size={35} />
//                     <span className="text-xs">
//                       {t("editCategory.noImage")}
//                     </span>
//                   </div>
//                 )}
//               </div>

//               {/* Upload Button */}
//               <div className="flex w-full flex-col items-center sm:items-start gap-2">
//                 <label
//                   htmlFor="uploadCategoryImage"
//                   className={`inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all
//                     ${
//                       !data.name.trim() || loading
//                         ? "cursor-not-allowed border-gray-200 bg-gray-200 text-gray-400 dark:border-neutral-700 dark:bg-neutral-700"
//                         : "border-green-200 bg-green-50 text-green-700 hover:bg-green-100 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
//                     }`}
//                 >
//                   <FiUpload size={17} />
//                   {loading
//                     ? t("editCategory.uploading")
//                     : t("editCategory.chooseImage")}
//                 </label>

//                 <input
//                   type="file"
//                   id="uploadCategoryImage"
//                   accept="image/*"
//                   disabled={!data.name.trim() || loading}
//                   onChange={handleUploadCategoryImage}
//                   className="hidden"
//                 />

//                 <p className="text-xs text-gray-500 dark:text-gray-400 text-center sm:text-start">
//                   {t("editCategory.supportedFormats")}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-gray-100 dark:border-neutral-800 pt-4">
//             <button
//               type="button"
//               onClick={() => close?.()}
//               disabled={loading}
//               className="rounded-xl border border-gray-200 dark:border-neutral-700 px-5 py-3 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors disabled:opacity-50 cursor-pointer"
//             >
//               {t("editCategory.cancel")}
//             </button>

//             <button
//               type="submit"
//               disabled={loading || !data.name.trim() || !data.image}
//               className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 dark:bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 dark:hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               <FiSave size={17} />
//               {loading
//                 ? t("editCategory.updating")
//                 : t("editCategory.updateCategory")}
//             </button>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default EditCategory;











import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { IoClose } from "react-icons/io5";
import {
  FiTag,
  FiImage,
  FiUpload,
  FiSave,
} from "react-icons/fi";

import uploadImage from "../utils/UploadImage";
import Axios from "../utils/Axios";
import SummaryApi from "./Common/SummerCommon";
import toast from "react-hot-toast";

const EditCategory = ({ close, fetchData, data: categoryData }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [data, setData] = useState({
    _id: categoryData?._id || "",
    name: categoryData?.name || "",
    image: categoryData?.image || "",
  });

  const [loading, setLoading] = useState(false);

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
      setLoading(true);

      const response = await uploadImage(file);
      const imageUrl = response?.data?.data?.url;

      if (!imageUrl) {
        toast.error(t("editCategory.imageUploadError"));
        return;
      }

      setData((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      toast.success(t("editCategory.imageUploadSuccess"));
    } catch (error) {
      console.error("Category image upload error:", error);
      toast.error(t("editCategory.imageUploadError"));
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  };

  // Update Category
  const handleSubmit = async (e) => {
    e.preventDefault();

    const categoryName = data.name.trim();

    if (!categoryName) {
      toast.error(t("editCategory.nameRequired"));
      return;
    }

    if (!data.image) {
      toast.error(t("editCategory.imageRequired"));
      return;
    }

    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.updateCategory,
        data: {
          ...data,
          name: categoryName,
        },
      });

      const responseData = response?.data;

      if (responseData?.success || responseData?.succuss) {
        toast.success(t("editCategory.updateSuccess"));

        if (fetchData) {
          await fetchData();
        }

        if (close) {
          close();
        }
      } else {
        toast.error(t("editCategory.updateError"));
      }
    } catch (error) {
      console.error("Update category error:", error);
      toast.error(t("editCategory.updateError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-busy={loading}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-5"
    >
      <div className="relative my-auto max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-gray-200 bg-white text-gray-800 shadow-2xl dark:border-neutral-700 dark:bg-neutral-900 dark:text-white">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-gray-100 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 dark:bg-blue-500/10">
              <FiTag className="text-xl text-green-600 dark:text-blue-400" />
            </div>

            <div className="min-w-0">
              <h2 className="text-base font-bold text-gray-800 dark:text-white sm:text-lg">
                {t("editCategory.title")}
              </h2>

              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {t("editCategory.description")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => close?.()}
            disabled={loading}
            aria-label={t("editCategory.close")}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-red-500/10"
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
              {t("editCategory.categoryName")}
            </label>

            <input
              type="text"
              id="categoryName"
              name="name"
              dir="auto"
              placeholder={t("editCategory.namePlaceholder")}
              value={data.name}
              onChange={handleOnChange}
              disabled={loading}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/10 disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-blue-500"
            />
          </div>

          {/* Category Image */}
          <div className="grid gap-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                {t("editCategory.categoryImage")}
              </h3>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t("editCategory.imageDescription")}
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60 sm:flex-row">

              {/* Image Preview */}
              <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-neutral-700 dark:bg-neutral-900 sm:w-40">
                {data.image ? (
                  <img
                    src={data.image}
                    alt={data.name || t("editCategory.category")}
                    className="h-full w-full object-contain p-2"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <FiImage size={35} />
                    <span className="text-xs">
                      {t("editCategory.noImage")}
                    </span>
                  </div>
                )}
              </div>

              {/* Upload Button */}
              <div className="flex w-full flex-col items-center gap-2 sm:items-start">
                <label
                  htmlFor="uploadCategoryImage"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all sm:w-auto ${
                    !data.name.trim() || loading
                      ? "cursor-not-allowed border-gray-200 bg-gray-200 text-gray-400 dark:border-neutral-700 dark:bg-neutral-700"
                      : "cursor-pointer border-green-200 bg-green-50 text-green-700 hover:bg-green-100 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
                  }`}
                >
                  <FiUpload size={17} />

                  {loading
                    ? t("editCategory.uploading")
                    : t("editCategory.chooseImage")}
                </label>

                <input
                  type="file"
                  id="uploadCategoryImage"
                  accept="image/*"
                  disabled={!data.name.trim() || loading}
                  onChange={handleUploadCategoryImage}
                  className="hidden"
                />

                <p className="text-center text-xs text-gray-500 dark:text-gray-400 sm:text-start">
                  {t("editCategory.supportedFormats")}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-4 dark:border-neutral-800 sm:flex-row">
            <button
              type="button"
              onClick={() => close?.()}
              disabled={loading}
              className="cursor-pointer rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-800"
            >
              {t("editCategory.cancel")}
            </button>

            <button
              type="submit"
              disabled={loading || !data.name.trim() || !data.image}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              <FiSave size={17} />

              {loading
                ? t("editCategory.updating")
                : t("editCategory.updateCategory")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EditCategory;
