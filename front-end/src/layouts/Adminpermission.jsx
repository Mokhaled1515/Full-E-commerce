
import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import isAdmin from "../utils/isAdmin";

const Adminpermission = ({ children }) => {
  const user = useSelector((state) => state.user);
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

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

  if (isAdmin(user.role)) {
    return children;
  }
  return <Navigate to="/dashboard/profile" replace />;
};

export default Adminpermission;
