
import React from "react";
import UserMenu from "../components/UserMenu";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Dashboard = () => {
  const { i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-white text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    >
      <div className="container mx-auto flex w-full justify-between gap-0 p-3">

        {/* Sidebar */}
        <aside
          className={`
            sticky top-24 hidden
            max-h-[calc(100vh-120px)]
            w-1/4 shrink-0 overflow-y-auto
            py-4 lg:block
            ${isArabic ? "border-l" : "border-r"}
            border-blue-200 dark:border-neutral-700
          `}
        >
          <UserMenu />
        </aside>

        {/* Dashboard Content */}
        <main className="min-h-[75vh] w-full min-w-0 bg-white p-4 dark:bg-gray-800">
          <Outlet />
        </main>

      </div>
    </section>
  );
};

export default Dashboard;
