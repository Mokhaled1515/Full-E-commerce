

import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import UserMenu from "../components/UserMenu";
import { IoCloseSharp } from "react-icons/io5";

const UserMenuMobile = () => {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white h-full w-full py-2 transition-colors duration-300"
    >
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label={t("userMenuMobile.close")}
        className={`text-neutral-800 dark:text-white block w-fit p-4 hover:text-green-600 dark:hover:text-blue-400 transition-colors ${isArabic ? "ml-0 mr-auto" : "ml-auto"
          }`}
      >
        <IoCloseSharp size={25} className="cursor-pointer" />
      </button>

      <div className="container mx-auto px-3 pb-8">
        <UserMenu />
      </div>
    </section>
  );
};

export default UserMenuMobile;
