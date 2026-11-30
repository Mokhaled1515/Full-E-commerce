// import React from 'react'
// import { useSelector } from 'react-redux'
// import { useTranslation } from "react-i18next";
// import isAdmin from '../utils/isAdmin'

// const Adminpermission = ({ children }) => {
//   const user = useSelector(state => state.user);
//   const { t, i18n } = useTranslation();
//   const isArabic = i18n.language?.startsWith("ar");


//   return (
//     <>
//       {isAdmin(user.role) ? (
//         children
//       ) : (
//         <p
//           dir={isArabic ? "rtl" : "ltr"}
//           className="rounded-lg bg-red-100 p-4 text-sm font-medium text-red-600 dark:bg-red-500/10 dark:text-red-400"
//         >
//           {t("adminPermission.denied")}
//         </p>
//       )}
//     </>
//   )
// }

// export default Adminpermission











import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import isAdmin from "../utils/isAdmin";

const Adminpermission = ({ children }) => {
  const user = useSelector((state) => state.user);
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  // Wait until user data is available
  if (!user?._id) {
    return (
      <div
        dir={isArabic ? "rtl" : "ltr"}
        className="flex min-h-[40vh] items-center justify-center"
      >
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {t("common.loading")}
        </p>
      </div>
    );
  }

  // Allow admins only
  if (isAdmin(user.role)) {
    return children;
  }

  // Redirect normal users
  return <Navigate to="/dashboard/profile" replace />;
};

export default Adminpermission;
