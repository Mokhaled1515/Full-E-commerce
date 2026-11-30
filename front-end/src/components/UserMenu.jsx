
// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import Divider from "./Divider";
// import Axios from "../utils/Axios";
// import SummaryApi from "./Common/SummerCommon";
// import { logout } from "../store/UserSlice";
// import toast from "react-hot-toast";
// import AxiosToastError from "../utils/AxiosToatsError";

// import {
//   HiExternalLink,
//   HiOutlineUser,
//   HiOutlineTag,
//   HiOutlineCollection,
//   HiOutlineCloudUpload,
//   HiOutlineShoppingBag,
//   HiOutlineClipboardList,
//   HiOutlineLocationMarker,
//   HiOutlineLogout,
  
// } from "react-icons/hi";

// import isAdmin from "../utils/isAdmin";

// const UserMenu = ({ close, variant = "sidebar" }) => {
//   const user = useSelector((state) => state.user);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const { t, i18n } = useTranslation();
//   const isArabic = i18n.language?.startsWith("ar");

//   const isDropdown = variant === "dropdown";

//   const handleClose = () => {
//     if (close) close();
//   };

//   const handlelogOut = async () => {
//     try {
//       const response = await Axios({
//         ...SummaryApi.logout,
//       });

//       if (response.data.success) {
//         handleClose();
//         dispatch(logout());
//         localStorage.clear();

//         toast.success(t("userMenu.logoutSuccess"));

//         navigate("/login");
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     }
//   };

//   const menuItemClass = (path) => `
//     group flex items-center gap-3 px-3.5 py-3 rounded-xl
//     text-sm font-medium transition-all duration-200 text-start
//     ${
//       location.pathname === path
//         ? "bg-green-50 text-green-700 dark:bg-blue-500/10 dark:text-blue-200"
//         : "text-gray-600 hover:bg-gray-50 hover:text-green-700 dark:text-gray-300 dark:hover:bg-neutral-800 dark:hover:text-blue-400"
//     }
//   `;

//   const iconClass = (path) => `
//     shrink-0 transition-colors duration-200
//     ${
//       location.pathname === path
//         ? "text-green-600 dark:text-blue-400"
//         : "text-gray-400 group-hover:text-green-600 dark:text-gray-500 dark:group-hover:text-blue-400"
//     }
//   `;

//   return (
//     <div
//       dir={isArabic ? "rtl" : "ltr"}
//       className={`w-full min-w-[210px] ${
//         isDropdown
//           ? "h-full min-h-0 grid grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden"
//           : "flex flex-col"
//       }`}
//     >
//       {/* Account Information */}
//       <div className="shrink-0">
//         <div className="px-3 pt-3 pb-3">
//           <div className="flex items-center gap-2.5 mb-3 px-1">
//             <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-50 text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
//               <HiOutlineUser size={20} />
//             </div>

//             <div className="min-w-0 flex-1">
//               <p className="font-bold text-sm text-gray-800 dark:text-white">
//                 {t("userMenu.myAccount")}
//               </p>

//               <p className="text-xs text-gray-400 dark:text-gray-500">
//                 {t("userMenu.accountSettings")}
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center justify-between gap-2 bg-gray-50 dark:bg-neutral-800/70 rounded-xl p-3 border border-gray-100 dark:border-neutral-700/50">
//             <div className="min-w-0">
//               <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
//                 {user.name || user.mobile}
//               </p>

//               {user.role === "ADMIN" && (
//                 <span className="inline-flex items-center mt-1.5 text-[10px] font-bold tracking-wide text-green-700 dark:text-blue-400 bg-green-100 dark:bg-blue-500/10 px-2 py-0.5 rounded-full">
//                   {t("userMenu.admin")}
//                 </span>
//               )}
//             </div>

//             <Link
//               onClick={handleClose}
//               to="/dashboard/profile"
//               title={t("userMenu.viewProfile")}
//               aria-label={t("userMenu.viewProfile")}
//               className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-gray-400 hover:text-green-700 hover:bg-green-100 dark:hover:text-blue-400 dark:hover:bg-blue-500/10 transition-all"
//             >
//               <HiExternalLink size={18} />
//             </Link>
//           </div>
//         </div>

//         <Divider />
//       </div>

//       {/* Scrollable Menu Links */}
//       <div
//         className={`flex flex-col gap-1 px-2 py-3 ${
//           isDropdown
//             ? "min-h-0 overflow-y-auto overscroll-contain custom-menu-scrollbar"
//             : ""
//         }`}
//       >
//         {isAdmin(user.role) && (
//           <>
//             <Link
//               to="/dashboard/category"
//               className={menuItemClass("/dashboard/category")}
//               onClick={handleClose}
//             >
//               <HiOutlineTag
//                 size={19}
//                 className={iconClass("/dashboard/category")}
//               />
//               <span>{t("userMenu.category")}</span>
//             </Link>

//             <Link
//               to="/dashboard/subcategory"
//               className={menuItemClass("/dashboard/subcategory")}
//               onClick={handleClose}
//             >
//               <HiOutlineCollection
//                 size={19}
//                 className={iconClass("/dashboard/subcategory")}
//               />
//               <span>{t("userMenu.subCategory")}</span>
//             </Link>

//             <Link
//               to="/dashboard/upload-product"
//               className={menuItemClass("/dashboard/upload-product")}
//               onClick={handleClose}
//             >
//               <HiOutlineCloudUpload
//                 size={19}
//                 className={iconClass("/dashboard/upload-product")}
//               />
//               <span>{t("userMenu.uploadProduct")}</span>
//             </Link>

//             <Link
//               to="/dashboard/product"
//               className={menuItemClass("/dashboard/product")}
//               onClick={handleClose}
//             >
//               <HiOutlineShoppingBag
//                 size={19}
//                 className={iconClass("/dashboard/product")}
//               />
//               <span>{t("userMenu.product")}</span>
//             </Link>
//           </>
//         )}

//         <Link
//           to="/dashboard/myorders"
//           className={menuItemClass("/dashboard/myorders")}
//           onClick={handleClose}
//         >
//           <HiOutlineClipboardList
//             size={19}
//             className={iconClass("/dashboard/myorders")}
//           />
//           <span>{t("userMenu.myOrders")}</span>
//         </Link>

//         {isAdmin(user.role) && (
//           <Link
//             to="/dashboard/orders"
//             className={menuItemClass("/dashboard/orders")}
//             onClick={handleClose}
//           >
//             <HiOutlineClipboardList
//               size={19}
//               className={iconClass("/dashboard/orders")}
//             />
//             <span>{t("userMenu.customerOrders")}</span>
//           </Link>
//         )}

//         <Link
//           to="/dashboard/address"
//           className={menuItemClass("/dashboard/address")}
//           onClick={handleClose}
//         >
//           <HiOutlineLocationMarker
//             size={19}
//             className={iconClass("/dashboard/address")}
//           />
//           <span>{t("userMenu.saveAddress")}</span>
//         </Link>
//       </div>

//       {/* Fixed Logout */}
//       <div className="px-3 dark:bg-transparent pt-2 pb-3 shrink-0 border-t border-gray-100 dark:border-neutral-700 bg-white">
//         <button
//           onClick={handlelogOut}
//           className="group flex items-center gap-3 w-full px-3.5 py-3 rounded-xl text-sm font-semibold text-red-500 bg-red-50/70 hover:bg-red-100 dark:text-red-400 dark:bg-red-500/5 dark:hover:bg-red-600/60 transition-all duration-200 cursor-pointer"
//         >
//           <HiOutlineLogout
//             size={19}
//             className={`shrink-0 transition-transform duration-200 ${
//               isArabic
//                 ? "group-hover:translate-x-0.5"
//                 : "group-hover:-translate-x-0.5"
//             }`}
//           />

//           <span>{t("userMenu.logout")}</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default UserMenu;












import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Divider from "./Divider";
import Axios from "../utils/Axios";
import SummaryApi from "./Common/SummerCommon";
import { logout } from "../store/UserSlice";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToatsError";

import {
  HiExternalLink,
  HiOutlineUser,
  HiOutlineTag,
  HiOutlineCollection,
  HiOutlineCloudUpload,
  HiOutlineShoppingBag,
  HiOutlineClipboardList,
  HiOutlineLocationMarker,
  HiOutlineLogout,
  HiOutlineChartBar,
} from "react-icons/hi";

import isAdmin from "../utils/isAdmin";

const UserMenu = ({ close, variant = "sidebar" }) => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const isDropdown = variant === "dropdown";

  const handleClose = () => {
    if (close) close();
  };

  const handlelogOut = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.logout,
      });

      if (response.data.success) {
        handleClose();
        dispatch(logout());
        localStorage.clear();

        toast.success(t("userMenu.logoutSuccess"));

        navigate("/login");
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  const menuItemClass = (path) => `
    group flex items-center gap-3 px-3.5 py-3 rounded-xl
    text-sm font-medium transition-all duration-200 text-start
    ${
      location.pathname === path
        ? "bg-green-50 text-green-700 dark:bg-blue-500/10 dark:text-blue-200"
        : "text-gray-600 hover:bg-gray-50 hover:text-green-700 dark:text-gray-300 dark:hover:bg-neutral-800 dark:hover:text-blue-400"
    }
  `;

  const iconClass = (path) => `
    shrink-0 transition-colors duration-200
    ${
      location.pathname === path
        ? "text-green-600 dark:text-blue-400"
        : "text-gray-400 group-hover:text-green-600 dark:text-gray-500 dark:group-hover:text-blue-400"
    }
  `;

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className={`w-full min-w-[210px] ${
        isDropdown
          ? "h-full min-h-0 grid grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden"
          : "flex flex-col"
      }`}
    >
      {/* Account Information */}
      <div className="shrink-0">
        <div className="px-3 pt-3 pb-3">
          <div className="flex items-center gap-2.5 mb-3 px-1">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-50 text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
              <HiOutlineUser size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-bold text-sm text-gray-800 dark:text-white">
                {t("userMenu.myAccount")}
              </p>

              <p className="text-xs text-gray-400 dark:text-gray-500">
                {t("userMenu.accountSettings")}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 bg-gray-50 dark:bg-neutral-800/70 rounded-xl p-3 border border-gray-100 dark:border-neutral-700/50">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
                {user.name || user.mobile}
              </p>

              {user.role === "ADMIN" && (
                <span className="inline-flex items-center mt-1.5 text-[10px] font-bold tracking-wide text-green-700 dark:text-blue-400 bg-green-100 dark:bg-blue-500/10 px-2 py-0.5 rounded-full">
                  {t("userMenu.admin")}
                </span>
              )}
            </div>

            <Link
              onClick={handleClose}
              to="/dashboard/profile"
              title={t("userMenu.viewProfile")}
              aria-label={t("userMenu.viewProfile")}
              className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-gray-400 hover:text-green-700 hover:bg-green-100 dark:hover:text-blue-400 dark:hover:bg-blue-500/10 transition-all"
            >
              <HiExternalLink size={18} />
            </Link>
          </div>
        </div>

        <Divider />
      </div>

      {/* Scrollable Menu Links */}
      <div
        className={`flex flex-col gap-1 px-2 py-3 ${
          isDropdown
            ? "min-h-0 overflow-y-auto overscroll-contain custom-menu-scrollbar"
            : ""
        }`}
      >
        {isAdmin(user.role) && (
          <>
            <Link
              to="/dashboard/category"
              className={menuItemClass("/dashboard/category")}
              onClick={handleClose}
            >
              <HiOutlineTag
                size={19}
                className={iconClass("/dashboard/category")}
              />
              <span>{t("userMenu.category")}</span>
            </Link>

            <Link
              to="/dashboard/subcategory"
              className={menuItemClass("/dashboard/subcategory")}
              onClick={handleClose}
            >
              <HiOutlineCollection
                size={19}
                className={iconClass("/dashboard/subcategory")}
              />
              <span>{t("userMenu.subCategory")}</span>
            </Link>

            <Link
              to="/dashboard/upload-product"
              className={menuItemClass("/dashboard/upload-product")}
              onClick={handleClose}
            >
              <HiOutlineCloudUpload
                size={19}
                className={iconClass("/dashboard/upload-product")}
              />
              <span>{t("userMenu.uploadProduct")}</span>
            </Link>

            <Link
              to="/dashboard/product"
              className={menuItemClass("/dashboard/product")}
              onClick={handleClose}
            >
              <HiOutlineShoppingBag
                size={19}
                className={iconClass("/dashboard/product")}
              />
              <span>{t("userMenu.product")}</span>
            </Link>
          </>
        )}

        <Link
          to="/dashboard/myorders"
          className={menuItemClass("/dashboard/myorders")}
          onClick={handleClose}
        >
          <HiOutlineClipboardList
            size={19}
            className={iconClass("/dashboard/myorders")}
          />
          <span>{t("userMenu.myOrders")}</span>
        </Link>

        {isAdmin(user.role) && (
          <>
            <Link
              to="/dashboard/orders"
              className={menuItemClass("/dashboard/orders")}
              onClick={handleClose}
            >
              <HiOutlineClipboardList
                size={19}
                className={iconClass("/dashboard/orders")}
              />
              <span>{t("userMenu.customerOrders")}</span>
            </Link>

            {/* Website Statistics - Admin Only */}
            <Link
              to="/dashboard/statistics"
              className={menuItemClass("/dashboard/statistics")}
              onClick={handleClose}
            >
              <HiOutlineChartBar
                size={19}
                className={iconClass("/dashboard/statistics")}
              />
              <span>{t("userMenu.websiteStatistics")}</span>
            </Link>
          </>
        )}

        <Link
          to="/dashboard/address"
          className={menuItemClass("/dashboard/address")}
          onClick={handleClose}
        >
          <HiOutlineLocationMarker
            size={19}
            className={iconClass("/dashboard/address")}
          />
          <span>{t("userMenu.saveAddress")}</span>
        </Link>
      </div>

      {/* Fixed Logout */}
      <div className="px-3 dark:bg-transparent pt-2 pb-3 shrink-0 border-t border-gray-100 dark:border-neutral-700 bg-white">
        <button
          onClick={handlelogOut}
          className="group flex items-center gap-3 w-full px-3.5 py-3 rounded-xl text-sm font-semibold text-red-500 bg-red-50/70 hover:bg-red-100 dark:text-red-400 dark:bg-red-500/5 dark:hover:bg-red-600/60 transition-all duration-200 cursor-pointer"
        >
          <HiOutlineLogout
            size={19}
            className={`shrink-0 transition-transform duration-200 ${
              isArabic
                ? "group-hover:translate-x-0.5"
                : "group-hover:-translate-x-0.5"
            }`}
          />

          <span>{t("userMenu.logout")}</span>
        </button>
      </div>
    </div>
  );
};

export default UserMenu;
