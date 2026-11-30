

// import React, { useEffect, useState } from "react";
// import UploadSubCategoryModel from "../components/UploadSubCategoryModel";
// import AxiosToastError from "../utils/AxiosToatsError";
// import Axios from "../utils/Axios";
// import SummaryApi from "../components/Common/SummerCommon";
// import DisplayTable from "../components/DisplayTable";
// import { createColumnHelper } from "@tanstack/react-table";
// import { BiSolidPencil } from "react-icons/bi";
// import { MdDelete } from "react-icons/md";
// import { HiOutlineCollection, HiOutlineTag } from "react-icons/hi";
// import ViewImage from "../components/ViewImage";
// import EditSubCategory from "../components/EditSubCategory";
// import ConfirmBox from "../components/ConfirmBox";
// import toast from "react-hot-toast";

// const SubCategory = () => {
//   const [openAddCategory, setopenAddCategory] = useState(false);
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [ImageURL, setImageURL] = useState("");
//   const [openEdit, setopenEdit] = useState(false);

//   const [editData, seteditData] = useState({ _id: "" });
//   const [deleteSubcategory, setdeleteSubcategory] = useState({ _id: "" });
//   const [openDeletConfirmBox, setopenConfirmBoxDelete] = useState(false);

//   const columnHelper = createColumnHelper();

//   // Fetch Sub Categories
//   const fetchSubCategory = async () => {
//     try {
//       setLoading(true);

//       const response = await Axios({
//         ...SummaryApi.getSubCategory,
//       });

//       const responseData = response.data;

//       if (responseData.success) {
//         setData(responseData.data || []);
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchSubCategory();
//   }, []);

//   // Table Columns
//   const column = [
//     columnHelper.accessor("name", {
//       header: "Sub Category",
//       cell: ({ row }) => (
//         <span className="font-semibold text-gray-700 dark:text-gray-200">
//           {row.original.name}
//         </span>
//       ),
//     }),

//     columnHelper.accessor("image", {
//       header: "Image",
//       cell: ({ row }) => (
//         <div className="flex justify-center items-center py-2">
//           {row.original.image ? (
//             <img
//               src={row.original.image}
//               alt={row.original.name}
//               onClick={() => setImageURL(row.original.image)}
//               className="w-12 h-12 object-cover rounded-xl border border-gray-100 dark:border-neutral-700 cursor-pointer hover:scale-105 transition-transform shadow-sm"
//             />
//           ) : (
//             <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-neutral-800 flex items-center justify-center text-gray-400">
//               <HiOutlineCollection size={22} />
//             </div>
//           )}
//         </div>
//       ),
//     }),

//     columnHelper.accessor("category", {
//       header: "Parent Category",
//       cell: ({ row }) => (
//         <div className="flex flex-wrap items-center gap-2 py-2">
//           {(row.original.category || []).map((c) => (
//             <span
//               key={c._id}
//               className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-green-50 text-green-700 border border-green-100 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20"
//             >
//               <HiOutlineTag size={13} />
//               {c.name}
//             </span>
//           ))}
//         </div>
//       ),
//     }),

//     columnHelper.accessor("_id", {
//       header: "Actions",
//       cell: ({ row }) => (
//         <div className="flex items-center justify-center gap-2">

//           <button
//             type="button"
//             title="Edit"
//             onClick={() => {
//               setopenEdit(true);
//               seteditData(row.original);
//             }}
//             className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20 transition-all cursor-pointer"
//           >
//             <BiSolidPencil size={19} />
//           </button>

//           <button
//             type="button"
//             title="Delete"
//             onClick={() => {
//               setopenConfirmBoxDelete(true);
//               setdeleteSubcategory(row.original);
//             }}
//             className="flex items-center justify-center w-9 h-9 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 transition-all cursor-pointer"
//           >
//             <MdDelete size={20} />
//           </button>

//         </div>
//       ),
//     }),
//   ];

//   // Delete Sub Category
//   const handleDeleteSubCategory = async () => {
//     try {
//       const response = await Axios({
//         ...SummaryApi.deleteSubCategory,
//         data: deleteSubcategory,
//       });

//       const responseData = response.data;

//       if (responseData.success) {
//         toast.success(responseData.message);

//         setopenConfirmBoxDelete(false);
//         setdeleteSubcategory({ _id: "" });

//         fetchSubCategory();
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     }
//   };

//   return (
//     <section
//       className="w-full min-h-full p-3 sm:p-5 lg:p-6 space-y-6"
//       data-aos="fade-up"
//       data-aos-duration="500"
//     >

//       {/* Page Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

//         <div>
//           <div className="flex items-center gap-2.5">
//             <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-green-100 text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
//               <HiOutlineCollection size={23} />
//             </div>

//             <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
//               Sub Categories
//             </h1>
//           </div>

//           <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
//             Manage and organize your product sub categories
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => setopenAddCategory(true)}
//           className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 text-white text-sm font-semibold shadow-sm transition-all cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700"
//         >
//           <span className="text-xl leading-none">+</span>
//           Add Sub Category
//         </button>

//       </div>

//       {/* Statistics */}
//       <div className="flex items-center">
//         <div className="flex items-center gap-3 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl px-4 py-3 shadow-sm min-w-[200px]">

//           <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400 flex items-center justify-center">
//             <HiOutlineCollection size={24} />
//           </div>

//           <div>
//             <p className="text-xs text-gray-500 dark:text-gray-400">
//               Total Sub Categories
//             </p>

//             <p className="text-xl font-bold text-gray-800 dark:text-white">
//               {data.length}
//             </p>
//           </div>

//         </div>
//       </div>

//       {/* Table Container */}
//       <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-sm overflow-hidden">

//         <div className="px-4 sm:px-5 py-4 border-b border-gray-100 dark:border-neutral-800">
//           <h2 className="font-bold text-gray-800 dark:text-white">
//             All Sub Categories
//           </h2>

//           <p className="text-xs text-gray-400 mt-1">
//             View and manage your sub categories
//           </p>
//         </div>

//         <div className="w-full overflow-x-auto">

//           {loading ? (
//             <div className="flex flex-col items-center justify-center py-16 gap-3">
//               <div className="w-9 h-9 border-4 border-green-100 border-t-green-600 rounded-full animate-spin dark:border-neutral-700 dark:border-t-blue-500" />

//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Loading sub categories...
//               </p>
//             </div>
//           ) : data.length > 0 ? (
//             <div className="min-w-[650px]">
//               <DisplayTable
//                 data={data}
//                 column={column}
//               />
//             </div>
//           ) : (
//             <div className="flex flex-col items-center justify-center py-16 px-4 text-center">

//               <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400 flex items-center justify-center mb-4">
//                 <HiOutlineCollection size={32} />
//               </div>

//               <h3 className="font-bold text-gray-800 dark:text-white">
//                 No Sub Categories Found
//               </h3>

//               <p className="text-sm text-gray-400 mt-2">
//                 Add your first sub category to get started.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => setopenAddCategory(true)}
//                 className="mt-5 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-all cursor-pointer dark:bg-blue-600"
//               >
//                 + Add Sub Category
//               </button>

//             </div>
//           )}

//         </div>
//       </div>

//       {/* Add Modal */}
//       {openAddCategory && (
//         <UploadSubCategoryModel
//           close={() => setopenAddCategory(false)}
//           fetchData={fetchSubCategory}
//         />
//       )}

//       {/* Image Preview */}
//       {ImageURL && (
//         <ViewImage
//           url={ImageURL}
//           close={() => setImageURL("")}
//         />
//       )}

//       {/* Edit Modal */}
//       {openEdit && (
//         <EditSubCategory
//           data={editData}
//           close={() => setopenEdit(false)}
//           fetchData={fetchSubCategory}
//         />
//       )}

//       {/* Delete Confirmation */}
//       {openDeletConfirmBox && (
//         <ConfirmBox
//           cancel={() => {
//             setopenConfirmBoxDelete(false);
//             setdeleteSubcategory({ _id: "" });
//           }}
//           close={() => {
//             setopenConfirmBoxDelete(false);
//             setdeleteSubcategory({ _id: "" });
//           }}
//           confirm={handleDeleteSubCategory}
//         />
//       )}

//     </section>
//   );
// };

// export default SubCategory;













import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import AxiosToastError from "../utils/AxiosToatsError";
import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import DisplayTable from "../components/DisplayTable";
import { createColumnHelper } from "@tanstack/react-table";

import { BiSolidPencil } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import {
  HiOutlineCollection,
  HiOutlineTag,
} from "react-icons/hi";
import { FiPlus, FiImage } from "react-icons/fi";

import UploadSubCategoryModel from "../components/UploadSubCategoryModel";
import ViewImage from "../components/ViewImage";
import EditSubCategory from "../components/EditSubCategory";
import ConfirmBox from "../components/ConfirmBox";
import toast from "react-hot-toast";

const SubCategory = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [openAddCategory, setopenAddCategory] = useState(false);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ImageURL, setImageURL] = useState("");
  const [openEdit, setopenEdit] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [editData, seteditData] = useState({ _id: "" });
  const [deleteSubcategory, setdeleteSubcategory] = useState({
    _id: "",
  });

  const [openDeletConfirmBox, setopenConfirmBoxDelete] =
    useState(false);

  const columnHelper = createColumnHelper();

  // Localized names
  const getName = (item) => {
    if (isArabic) {
      return item?.nameAr || item?.name || "";
    }

    return item?.nameEn || item?.name || "";
  };

  // Fetch Sub Categories
  const fetchSubCategory = async () => {
    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.getSubCategory,
      });

      const responseData = response.data;

      if (responseData?.success || responseData?.succuss) {
        setData(responseData.data || []);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubCategory();
  }, []);

  // Delete Sub Category
  const handleDeleteSubCategory = async () => {
    if (!deleteSubcategory?._id || deleting) return;

    try {
      setDeleting(true);

      const deletedId = deleteSubcategory._id;

      const response = await Axios({
        ...SummaryApi.deleteSubCategory,
        data: deleteSubcategory,
      });

      const responseData = response.data;

      if (responseData?.success || responseData?.succuss) {
        toast.success(
          responseData.message || t("subCategory.deleteSuccess")
        );

        // Remove immediately from UI
        setData((prev) =>
          prev.filter((item) => item._id !== deletedId)
        );

        setopenConfirmBoxDelete(false);
        setdeleteSubcategory({ _id: "" });

        // Refresh data from server
        await fetchSubCategory();
      } else {
        toast.error(
          responseData?.message || t("subCategory.deleteError")
        );
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setDeleting(false);
    }
  };

  // Table Columns
  const column = [
    columnHelper.accessor("name", {
      header: t("subCategory.subCategoryName"),
      cell: ({ row }) => (
        <span className="font-semibold text-gray-700 dark:text-gray-200">
          {getName(row.original)}
        </span>
      ),
    }),

    columnHelper.accessor("image", {
      header: t("subCategory.image"),
      cell: ({ row }) => (
        <div className="flex justify-center items-center py-2">
          {row.original.image ? (
            <img
              src={row.original.image}
              alt={getName(row.original)}
              onClick={() => setImageURL(row.original.image)}
              className="w-12 h-12 object-cover rounded-xl border border-gray-100 dark:border-neutral-700 cursor-pointer hover:scale-105 transition-transform shadow-sm"
            />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-neutral-800 flex items-center justify-center text-gray-400">
              <FiImage size={21} />
            </div>
          )}
        </div>
      ),
    }),

    columnHelper.accessor("category", {
      header: t("subCategory.parentCategory"),
      cell: ({ row }) => (
        <div className="flex flex-wrap items-center gap-2 py-2">
          {(row.original.category || []).map((category) => (
            <span
              key={category._id}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-green-50 text-green-700 border border-green-100 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20"
            >
              <HiOutlineTag size={13} />
              {getName(category)}
            </span>
          ))}
        </div>
      ),
    }),

    columnHelper.accessor("_id", {
      header: t("subCategory.actions"),
      cell: ({ row }) => (
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            title={t("subCategory.edit")}
            aria-label={t("subCategory.edit")}
            onClick={() => {
              setopenEdit(true);
              seteditData(row.original);
            }}
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20 transition-all cursor-pointer"
          >
            <BiSolidPencil size={19} />
          </button>

          <button
            type="button"
            title={t("subCategory.delete")}
            aria-label={t("subCategory.delete")}
            onClick={() => {
              setopenConfirmBoxDelete(true);
              setdeleteSubcategory(row.original);
            }}
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 transition-all cursor-pointer"
          >
            <MdDelete size={20} />
          </button>
        </div>
      ),
    }),
  ];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full min-h-full p-3 sm:p-5 lg:p-6 space-y-6"
      data-aos="fade-up"
      data-aos-duration="500"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-green-100 text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
              <HiOutlineCollection size={23} />
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
              {t("subCategory.title")}
            </h1>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {t("subCategory.description")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setopenAddCategory(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700 w-full sm:w-auto"
        >
          <FiPlus size={19} />
          {t("subCategory.addSubCategory")}
        </button>
      </div>

      {/* Statistics */}
      <div className="flex items-center">
        <div className="flex items-center gap-3 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl px-4 py-3 shadow-sm min-w-[200px]">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400 flex items-center justify-center">
            <HiOutlineCollection size={24} />
          </div>

          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t("subCategory.totalSubCategories")}
            </p>

            <p className="text-xl font-bold text-gray-800 dark:text-white tabular-nums">
              {data.length}
            </p>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="px-4 sm:px-5 py-4 border-b border-gray-100 dark:border-neutral-800">
          <h2 className="font-bold text-gray-800 dark:text-white">
            {t("subCategory.allSubCategories")}
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            {t("subCategory.tableDescription")}
          </p>
        </div>

        <div className="w-full overflow-x-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-9 h-9 border-4 border-green-100 border-t-green-600 rounded-full animate-spin dark:border-neutral-700 dark:border-t-blue-500" />

              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t("subCategory.loading")}
              </p>
            </div>
          ) : data.length > 0 ? (
            <div className="min-w-[650px]">
              <DisplayTable
                data={data}
                column={column}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400 flex items-center justify-center mb-4">
                <HiOutlineCollection size={32} />
              </div>

              <h3 className="font-bold text-gray-800 dark:text-white">
                {t("subCategory.noSubCategories")}
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                {t("subCategory.noSubCategoriesDescription")}
              </p>

              <button
                type="button"
                onClick={() => setopenAddCategory(true)}
                className="mt-5 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-all cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <FiPlus size={17} />
                {t("subCategory.addSubCategory")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Modal */}
      {openAddCategory && (
        <UploadSubCategoryModel
          close={() => setopenAddCategory(false)}
          fetchData={fetchSubCategory}
        />
      )}

      {/* Image Preview */}
      {ImageURL && (
        <ViewImage
          url={ImageURL}
          close={() => setImageURL("")}
        />
      )}

      {/* Edit Modal */}
      {openEdit && (
        <EditSubCategory
          data={editData}
          close={() => setopenEdit(false)}
          fetchData={fetchSubCategory}
        />
      )}

      {/* Delete Confirmation */}
      {openDeletConfirmBox && (
        <ConfirmBox
          cancel={() => {
            setopenConfirmBoxDelete(false);
            setdeleteSubcategory({ _id: "" });
          }}
          close={() => {
            setopenConfirmBoxDelete(false);
            setdeleteSubcategory({ _id: "" });
          }}
          confirm={handleDeleteSubCategory}
        />
      )}
    </section>
  );
};

export default SubCategory;

