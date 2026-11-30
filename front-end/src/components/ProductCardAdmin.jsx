// import React, { useState } from 'react'
// import EditProductAdmin from './EditProductAdmin'
// import ConfirmBox from './ConfirmBox'
// import { IoClose } from 'react-icons/io5'
// import SummaryApi from './Common/SummerCommon'
// import Axios from '../utils/Axios'
// import AxiosToastError from '../utils/AxiosToatsError'
// import toast from 'react-hot-toast'
// const ProductCardAdmin = ({ data, fetchProductData }) => {
//   const [editOpen,setEditOpen] = useState(false)
//   const [openDelete,setOpenDelete] = useState(false)
//   const handleDeleteCanel = ()=>{
//     setOpenDelete(false)
//   }
//   const handleDelete = async ()=>{
// try{
// const response = await Axios({
//   ...SummaryApi.deleteProduct,
//   data: {
//     _id: data._id
//   }
// })

// const {data: responseData } = response
// if(responseData.success){
// toast.success(responseData.message)
// if(fetchProductData){
//   fetchProductData()
// }
// setOpenDelete(false)
// }
// }
// catch(error){
// AxiosToastError(error)
// }
//   }
//   return (
//     <div className='w-36 p-4 bg-white dark:bg-slate-800 rounded'id='nono-Card'>
//         <div className=''>
//             <img src={data?.image[0]} alt={data?.name}
//             // loading='lazy'
//             className='w-full h-full object-scale-down dark:rounded'
//             />
//         </div>
//         <p className='text-ellipsis line-clamp-2 font-medium'>{data?.name}</p>
//         <p className='text-slate-500 dark:text-slate-300'>{data?.unit}</p>
//         <div className='grid grid-cols-2 gap-2 py-2 forme'>
//           <button onClick={()=>setEditOpen(true)} className='cursor-pointer border dark:bg-blue-600 dark:text-white dark:border-blue-300 dark:hover:bg-blue-700 border-green-600 hover:bg-green-300 rounded text-green-800 bg-green-100  px-1 py-1 text-sm'>Edit</button>
//           <button onClick={()=>setOpenDelete(true)} className='cursor-pointer border dark:bg-red-800 dark:text-white dark:hover:bg-red-700 border-red-400 hover:bg-red-300 rounded text-red-700 bg-red-200 px-1 py-1 text-sm'>Delete</button>
//         </div>
//         {
//           editOpen && (
//             <EditProductAdmin fetchProductData={fetchProductData} data={data} close={()=>setEditOpen(false)}/>

//           )
//         }
//        {
//         openDelete && (
//           <section className='fixed top-0 left-0 right-0 bottom-0 bg-neutral-600/80 z-50 p-4 flex justify-center items-center'>
//               <div className='bg-white p-4 w-full max-w-md dark:bg-black rounded'>
//                   <div className='flex justify-between items-center gap-4'>
//                     <h3 className='font-semibold'>Permanent Delete</h3>
//                     <button className='cursor-pointer' onClick={()=>setOpenDelete(false)}>
//                         <IoClose size={25}/>
//                     </button>
//                   </div>
//                   <p>Are You Sure want to delete permanent ?</p>
//                   <div className='flex justify-end gap-5 py-4'>
//                     <button onClick={handleDeleteCanel} className='cursor-pointer border px-3 py-1 rounded bg-red-100 text-red-600 border-red-400 hover:bg-red-200'>Cancel</button>
//                     <button onClick={handleDelete} className='cursor-pointer border px-3 py-1 rounded bg-green-100 text-green-600 border-green-400 hover:bg-green-200'>Delete</button>
//                   </div>
//               </div>
//           </section>
//         )
//        }
//     </div>
//   )
// }

// export default ProductCardAdmin











import React, { useState } from "react";
import EditProductAdmin from "./EditProductAdmin";
import { IoClose } from "react-icons/io5";
import SummaryApi from "./Common/SummerCommon";
import Axios from "../utils/Axios";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const ProductCardAdmin = ({ data, fetchProductData }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [editOpen, setEditOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const productName = isArabic
    ? data?.nameAr || data?.name || ""
    : data?.nameEn || data?.name || "";

  const productUnit = isArabic
    ? data?.unitAr || data?.unit || ""
    : data?.unitEn || data?.unit || "";

  const handleDeleteCancel = () => {
    if (deleting) return;
    setOpenDelete(false);
  };

  const handleDelete = async () => {
    if (deleting) return;

    try {
      setDeleting(true);

      const response = await Axios({
        ...SummaryApi.deleteProduct,
        data: {
          _id: data._id,
        },
      });

      const responseData = response?.data;

      if (responseData?.success) {
        toast.success(t("productCard.deleteSuccess"));

        setOpenDelete(false);

        if (fetchProductData) {
          await fetchProductData();
        }
      } else {
        toast.error(t("productCard.deleteError"));
      }
    } catch (error) {
      console.error("Delete product error:", error);
      toast.error(t("productCard.deleteError"));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="w-36 p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm"
    >
      {/* Product Image */}
      <div className="w-full h-28 flex items-center justify-center overflow-hidden">
        <img
          src={data?.image?.[0] || ""}
          alt={productName || t("productCard.productImage")}
          loading="lazy"
          className="w-full h-full object-scale-down"
        />
      </div>

      {/* Product Details */}
      <p className="text-ellipsis line-clamp-2 font-medium text-gray-800 dark:text-white mt-2 text-sm">
        {productName}
      </p>

      <p className="text-slate-500 dark:text-slate-300 text-xs mt-1">
        {productUnit}
      </p>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-2 py-3">
        <button
          type="button"
          onClick={() => setEditOpen(true)}
          className="cursor-pointer border dark:bg-blue-600 dark:text-white dark:border-blue-300 dark:hover:bg-blue-700 border-green-600 hover:bg-green-300 rounded text-green-800 bg-green-100 px-1 py-1.5 text-sm transition-colors"
        >
          {t("productCard.edit")}
        </button>

        <button
          type="button"
          onClick={() => setOpenDelete(true)}
          className="cursor-pointer border dark:bg-red-800 dark:text-white dark:hover:bg-red-700 border-red-400 hover:bg-red-300 rounded text-red-700 bg-red-200 px-1 py-1.5 text-sm transition-colors"
        >
          {t("productCard.delete")}
        </button>
      </div>

      {/* Edit Product Modal */}
      {editOpen && (
        <EditProductAdmin
          fetchProductData={fetchProductData}
          data={data}
          close={() => setEditOpen(false)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {openDelete && (
        <section
          dir={isArabic ? "rtl" : "ltr"}
          className="fixed inset-0 bg-neutral-600/80 dark:bg-black/80 z-[100] p-4 flex justify-center items-center backdrop-blur-sm"
        >
          <div className="bg-white dark:bg-neutral-900 text-gray-800 dark:text-white p-5 w-full max-w-md rounded-2xl shadow-2xl border border-gray-100 dark:border-neutral-700">
            <div className="flex justify-between items-center gap-4">
              <h3 className="font-bold text-lg">
                {t("productCard.confirmDeleteTitle")}
              </h3>

              <button
                type="button"
                className="cursor-pointer text-gray-500 hover:text-red-500 transition-colors"
                onClick={handleDeleteCancel}
                disabled={deleting}
                aria-label={t("productCard.close")}
              >
                <IoClose size={25} />
              </button>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">
              {t("productCard.confirmDeleteMessage")}
            </p>

            <div className="flex justify-end gap-3 py-5">
              <button
                type="button"
                onClick={handleDeleteCancel}
                disabled={deleting}
                className="cursor-pointer border px-4 py-2 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-neutral-700 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t("productCard.cancel")}
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="cursor-pointer border px-4 py-2 rounded-lg bg-red-600 text-white border-red-600 hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deleting
                  ? t("productCard.deleting")
                  : t("productCard.confirmDelete")}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductCardAdmin;
