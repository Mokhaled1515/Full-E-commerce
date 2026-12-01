
import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiXCircle } from "react-icons/fi";

const Cancel = () => {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="m-2 mx-auto flex w-full max-w-md flex-col items-center justify-center gap-5 rounded-xl bg-red-100 px-4 py-6 dark:m-2 dark:bg-red-400"
    >
      <FiXCircle
        size={55}
        className="text-red-600 dark:text-red-900"
      />

      <p className="text-center text-lg font-bold text-red-800 dark:text-black">
        {t("cancel.orderCancelled")}
      </p>

      <Link
        to="/"
        className="rounded-lg border border-red-900 px-4 py-2 text-sm font-semibold text-red-900 transition-all hover:bg-red-900 hover:text-white dark:text-red-950 dark:hover:text-white"
      >
        {t("cancel.goHome")}
      </Link>
    </div>
  );
};

export default Cancel;
