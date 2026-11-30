
// import React, { useState } from "react";
// import DarkMode from "./Darkmode";
// import logo from "../assets/NOURYFreshGrocryLogo.png";
// import Search from "./Search";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { FaRegCircleUser } from "react-icons/fa6";
// import useMobile from "../hooks/useMobile";
// import { GiShoppingCart } from "react-icons/gi";
// import { useSelector } from "react-redux";
// import { VscTriangleDown, VscTriangleUp } from "react-icons/vsc";
// import UserMenu from "./UserMenu";
// import { DisplayPriceInRupees } from "../utils/DisplayPriceInRupees";
// import { useGlobalContext } from "../provider/GlobalProvider";
// import DisplayCartItem from "./DisplayCartItem";
// import { useTranslation } from "react-i18next";
// import { FiGlobe } from "react-icons/fi";

// const Header = () => {
//   const [isMobile] = useMobile();

//   const location = useLocation();
//   const isSearchPage = location.pathname === "/search";

//   const navigate = useNavigate();

//   const { t, i18n } = useTranslation();

//   const isArabic = i18n.language.startsWith("ar");

//   const toggleLanguage = () => {
//     i18n.changeLanguage(isArabic ? "en" : "ar");
//   };

//   const user = useSelector((state) => state?.user);
//   const cartItem = useSelector((state) => state.cartItem.cart);

//   const [openUserMenu, setopenUserMenu] = useState(false);
//   const [openCartSection, setOpenCartSection] = useState(false);

//   const { totalPrice, totalQty } = useGlobalContext();

//   const redirectToLoginPage = () => {
//     navigate("/login");
//   };

//   const handleCloseUserMenu = () => {
//     setopenUserMenu(false);
//   };

//   const handleMobileUser = () => {
//     if (!user?._id) {
//       navigate("/login");
//       return;
//     }

//     navigate("/user");
//   };

//   return (
//     <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-neutral-700 transition-colors duration-300">

//       {/* Main Header */}
//       {!(isSearchPage && isMobile) && (
//         <div className="container mx-auto w-full px-3 sm:px-5 lg:px-6">
//           <div className="flex items-center justify-between gap-3 py-2.5 sm:py-3">

//             {/* Logo */}
//             <div className="shrink-0">
//               <Link
//                 to="/"
//                 className="flex items-center justify-center outline-none"
//               >
//                 <img
//                   src={logo}
//                   alt="NOURY"
//                   className="hidden lg:block w-[115px] xl:w-[100px] h-auto object-contain"
//                 />

//                 <img
//                   src={logo}
//                   alt="NOURY"
//                   className="lg:hidden w-[85px] sm:w-[100px] h-auto object-contain"
//                 />
//               </Link>
//             </div>

//             {/* Desktop Search */}
//             <div className="hidden lg:block flex-1 max-w-2xl mx-6">
//               <Search />
//             </div>

//             {/* Header Actions */}
//             <div className="flex items-center justify-end gap-2 sm:gap-3 lg:gap-4">

//               {/* Mobile User */}
//               <button
//                 type="button"
//                 onClick={handleMobileUser}
//                 aria-label={t("header.account")}
//                 className="lg:hidden cursor-pointer flex items-center justify-center w-10 h-10 rounded-full text-gray-600 hover:bg-green-50 hover:text-green-600 dark:text-gray-300 dark:hover:bg-neutral-800 dark:hover:text-blue-400 transition-all duration-200"
//               >
//                 <FaRegCircleUser size={23} />
//               </button>

//               {/* Desktop Account */}
//               <div className="hidden lg:block">
//                 {user?._id ? (
//                   <div className="relative">

//                     <button
//                       type="button"
//                       onClick={() => setopenUserMenu((prev) => !prev)}
//                       aria-expanded={openUserMenu}
//                       aria-label={t("header.account")}
//                       className={`flex items-center cursor-pointer gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-200 transition-all duration-200 ${openUserMenu
//                         ? "bg-gray-100 dark:bg-neutral-800"
//                         : "hover:bg-gray-100 dark:hover:bg-neutral-800"
//                         }`}
//                     >
//                       <FaRegCircleUser size={19} />

//                       <span className="font-medium text-sm">
//                         {t("header.account")}
//                       </span>

//                       {openUserMenu ? (
//                         <VscTriangleUp size={15} />
//                       ) : (
//                         <VscTriangleDown size={15} />
//                       )}
//                     </button>

//                     {/* Account Dropdown */}
//                     {openUserMenu && (
//                       <div className="absolute start-0 top-full pt-2 z-50">

//                         <div className="w-[240px] h-[min(560px,calc(100dvh-100px))] flex flex-col bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-700 rounded-2xl shadow-xl shadow-gray-900/10 dark:shadow-black/30 overflow-hidden">

//                           <UserMenu
//                             close={handleCloseUserMenu}
//                             variant="dropdown"
//                           />

//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={redirectToLoginPage}
//                     className="flex items-center cursor-pointer gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-200 font-medium text-sm hover:bg-green-50 hover:text-green-700 dark:hover:bg-neutral-800 dark:hover:text-blue-400 transition-all duration-200"
//                   >
//                     <FaRegCircleUser size={18} />
//                     {t("header.login")}
//                   </button>
//                 )}
//               </div>

//               {/* Language Switcher */}
//               <button
//                 type="button"
//                 onClick={toggleLanguage}
//                 aria-label={t("header.language")}
//                 className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-green-50 hover:text-green-700 dark:hover:bg-neutral-800 dark:hover:text-blue-400 font-medium text-sm transition-all duration-200 cursor-pointer"
//               >
//                 <FiGlobe size={19} />
//                 <span>{t("header.language")}</span>
//               </button>

//               {/* Desktop Cart */}
//               <div className="hidden lg:block">
//                 <button
//                   type="button"
//                   onClick={() => setOpenCartSection(true)}
//                   className="group flex cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700 items-center gap-2.5 bg-green-600 hover:bg-green-700 active:scale-95 text-white px-3.5 py-2 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
//                 >
//                   <GiShoppingCart
//                     size={28}
//                     className="transition-transform duration-200 group-hover:scale-110"
//                   />

//                   <div className="text-start">
//                     {cartItem?.length > 0 ? (
//                       <>
//                         <p className="text-xs font-semibold">
//                           {totalQty} {t("header.items")}
//                         </p>

//                         <p className="text-sm font-bold">
//                           {DisplayPriceInRupees(totalPrice)}
//                         </p>
//                       </>
//                     ) : (
//                       <p className="text-sm font-semibold">
//                         {t("header.myCart")}
//                       </p>
//                     )}
//                   </div>
//                 </button>
//               </div>

//               {/* Dark Mode */}
//               <div className="flex items-center justify-center">
//                 <DarkMode />
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//       {/* Mobile Search */}
//       <div className="container mx-auto px-3 pb-3 lg:hidden">
//         <Search />
//       </div>

//       {/* Cart Sidebar */}
//       {openCartSection && (
//         <DisplayCartItem close={() => setOpenCartSection(false)} />
//       )}
//     </header>
//   );
// };

// export default Header;






import React, { useState } from "react";
import DarkMode from "./Darkmode";
import logo from "../assets/NOURYFreshGrocryLogo.png";
import Search from "./Search";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaRegCircleUser } from "react-icons/fa6";
import { GiShoppingCart } from "react-icons/gi";
import { VscTriangleDown, VscTriangleUp } from "react-icons/vsc";
import { FiGlobe } from "react-icons/fi";

import useMobile from "../hooks/useMobile";
import { useSelector } from "react-redux";
import UserMenu from "./UserMenu";
import { DisplayPriceInRupees } from "../utils/DisplayPriceInRupees";
import { useGlobalContext } from "../provider/GlobalProvider";
import DisplayCartItem from "./DisplayCartItem";
import { useTranslation } from "react-i18next";

const Header = () => {
  const [isMobile] = useMobile();

  const location = useLocation();
  const navigate = useNavigate();

  const isSearchPage = location.pathname === "/search";

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const toggleLanguage = () => {
    i18n.changeLanguage(isArabic ? "en" : "ar");
  };

  const user = useSelector((state) => state?.user);
  const cartItem = useSelector((state) => state.cartItem.cart);

  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [openCartSection, setOpenCartSection] = useState(false);

  const { totalPrice, totalQty } = useGlobalContext();

  const redirectToLoginPage = () => {
    navigate("/login");
  };

  const handleCloseUserMenu = () => {
    setOpenUserMenu(false);
  };

  const handleMobileUser = () => {
    if (!user?._id) {
      navigate("/login");
      return;
    }

    navigate("/user");
  };

  return (
    <header className="sticky top-0 z-40 w-full min-w-0 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-neutral-700 transition-colors duration-300">

      {/* Main Header */}
      {!(isSearchPage && isMobile) && (
        <div className="container mx-auto w-full min-w-0 px-2 max-[279px]:px-1.5 sm:px-5 lg:px-6">

          <div className="flex min-w-0 items-center justify-between gap-2 max-[279px]:gap-1 py-2.5 sm:py-3">

            {/* Logo */}
            <div className="shrink-0 min-w-0">
              <Link
                to="/"
                aria-label="NOURY Home"
                className="flex items-center justify-center outline-none"
              >
                <img
                  src={logo}
                  alt="NOURY"
                  className="hidden lg:block w-[115px] xl:w-[100px] h-auto object-contain"
                />

                <img
                  src={logo}
                  alt="NOURY"
                  className="lg:hidden w-[clamp(58px,23vw,85px)] sm:w-[100px] h-auto object-contain"
                />
              </Link>
            </div>

            {/* Desktop Search */}
            <div className="hidden lg:block flex-1 min-w-0 max-w-2xl mx-6">
              <Search />
            </div>

            {/* Header Actions */}
            <div className="flex shrink-0 items-center justify-end gap-2 max-[279px]:gap-1 sm:gap-3 lg:gap-4">

              {/* Mobile User */}
              <button
                type="button"
                onClick={handleMobileUser}
                aria-label={t("header.account")}
                className="lg:hidden shrink-0 flex items-center justify-center w-9 h-9 max-[279px]:w-8 max-[279px]:h-8 rounded-full text-gray-600 hover:bg-green-50 hover:text-green-600 dark:text-gray-300 dark:hover:bg-neutral-800 dark:hover:text-blue-400 transition-all duration-200"
              >
                <FaRegCircleUser className="text-xl max-[279px]:text-lg" />
              </button>

              {/* Desktop Account */}
              <div className="hidden lg:block">
                {user?._id ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenUserMenu((prev) => !prev)}
                      aria-expanded={openUserMenu}
                      aria-label={t("header.account")}
                      className={`flex items-center cursor-pointer gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-200 transition-all duration-200 ${
                        openUserMenu
                          ? "bg-gray-100 dark:bg-neutral-800"
                          : "hover:bg-gray-100 dark:hover:bg-neutral-800"
                      }`}
                    >
                      <FaRegCircleUser size={19} />

                      <span className="font-medium text-sm">
                        {t("header.account")}
                      </span>

                      {openUserMenu ? (
                        <VscTriangleUp size={15} />
                      ) : (
                        <VscTriangleDown size={15} />
                      )}
                    </button>

                    {/* Account Dropdown */}
                    {openUserMenu && (
                      <div className="absolute start-0 top-full pt-2 z-50">
                        <div className="w-[240px] h-[min(560px,calc(100dvh-100px))] flex flex-col bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-700 rounded-2xl shadow-xl shadow-gray-900/10 dark:shadow-black/30 overflow-hidden">
                          <UserMenu
                            close={handleCloseUserMenu}
                            variant="dropdown"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={redirectToLoginPage}
                    className="flex items-center cursor-pointer gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-200 font-medium text-sm hover:bg-green-50 hover:text-green-700 dark:hover:bg-neutral-800 dark:hover:text-blue-400 transition-all duration-200"
                  >
                    <FaRegCircleUser size={18} />
                    {t("header.login")}
                  </button>
                )}
              </div>

              {/* Language Switcher */}
              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={t("header.language")}
                title={t("header.language")}
                className="shrink-0 flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 max-[279px]:px-1.5 sm:px-3 py-2 max-[279px]:py-1.5 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-green-50 hover:text-green-700 dark:hover:bg-neutral-800 dark:hover:text-blue-400 font-medium text-sm transition-all duration-200 cursor-pointer"
              >
                <FiGlobe className="text-lg max-[279px]:text-base shrink-0" />

                <span className="max-[279px]:hidden">
                  {t("header.language")}
                </span>
              </button>

              {/* Desktop Cart */}
              <div className="hidden lg:block shrink-0">
                <button
                  type="button"
                  onClick={() => setOpenCartSection(true)}
                  className="group flex cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700 items-center gap-2.5 bg-green-600 hover:bg-green-700 active:scale-95 text-white px-3.5 py-2 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <GiShoppingCart
                    size={28}
                    className="transition-transform duration-200 group-hover:scale-110"
                  />

                  <div className="text-start">
                    {cartItem?.length > 0 ? (
                      <>
                        <p className="text-xs font-semibold">
                          {totalQty} {t("header.items")}
                        </p>

                        <p className="text-sm font-bold">
                          {DisplayPriceInRupees(totalPrice)}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm font-semibold">
                        {t("header.myCart")}
                      </p>
                    )}
                  </div>
                </button>
              </div>

              {/* Dark Mode */}
              <div className="shrink-0 flex items-center justify-center">
                <DarkMode />
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Mobile Search */}
      <div className="container mx-auto w-full min-w-0 px-2 max-[279px]:px-1.5 pb-3 lg:hidden">
        <Search />
      </div>

      {/* Cart Sidebar */}
      {openCartSection && (
        <DisplayCartItem close={() => setOpenCartSection(false)} />
      )}
    </header>
  );
};

export default Header;
