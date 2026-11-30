
import React, { useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import useMobile from "../hooks/useMobile";
import { useTranslation } from "react-i18next";

const Search = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  const [isSearchPage, setIsSearchPage] = useState(false);
  const [isMobile] = useMobile();

  // Get search query safely
  const searchText = new URLSearchParams(location.search).get("q") || "";

  useEffect(() => {
    setIsSearchPage(location.pathname === "/search");
  }, [location.pathname]);

  const redirectToSearchPage = () => {
    navigate("/search");
  };

  const handleOnChange = (e) => {
    const value = e.target.value;
    navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  const searchExamples = isArabic
    ? [
        "ابحث عن اللحوم",
        1000,
        "ابحث عن الأسماك",
        1000,
        "ابحث عن الخبز",
        1000,
        "ابحث عن الجزر",
        1000,
        "ابحث عن التفاح",
        1000,
        "ابحث عن المنتجات",
        1000,
      ]
    : [
        'Search "meat"',
        1000,
        'Search "fish"',
        1000,
        'Search "bread"',
        1000,
        'Search "carrot"',
        1000,
        'Search "Apple"',
        1000,
        'Search "banana"',
        1000,
      ];

  return (
    <div
      id="search"
      className="
        w-full
        max-w-full
        min-w-0
        h-10
        min-[300px]:h-11
        lg:h-12
        rounded-lg
        border-[0.5px]
        border-gray-400
        overflow-hidden
        flex
        items-center
        text-neutral-500
        bg-slate-50
        dark:bg-gray-500/50
        group
        focus-within:border-amber-400
      "
    >
      {/* Search / Back Button */}
      <div
        id="search-bar"
        className="shrink-0 h-full flex items-center"
      >
        {isMobile && isSearchPage ? (
          <Link
            to="/"
            aria-label={t("common.back")}
            className="
              flex justify-center items-center
              h-8 w-8 min-w-8 m-1
              text-neutral-600
              cursor-pointer
              group-focus-within:text-amber-400
              bg-white rounded-full shadow-md
              dark:bg-black/50
            "
          >
            {isArabic ? (
              <FaArrowRight size={16} />
            ) : (
              <FaArrowLeft size={16} />
            )}
          </Link>
        ) : (
          <button
            type="button"
            onClick={redirectToSearchPage}
            aria-label={t("header.search")}
            className="
              flex justify-center items-center
              h-full px-2 min-[300px]:px-3
              text-neutral-600
              cursor-pointer shrink-0
              group-focus-within:text-amber-400
            "
          >
            <IoIosSearch size={20} className="dark:text-orange-200" />
          </button>
        )}
      </div>

      {/* Search Content */}
      <div
        id="search-bar2"
        className="flex-1 min-w-0 w-full h-full overflow-hidden"
      >
        {!isSearchPage ? (
          <button
            type="button"
            onClick={redirectToSearchPage}
            className="
              w-full h-full min-w-0
              flex items-center
              text-start
              overflow-hidden whitespace-nowrap
              cursor-text
            "
          >
            <span
              className="
                min-w-0 max-w-full
                overflow-hidden whitespace-nowrap
                text-ellipsis
                text-sm min-[300px]:text-base
              "
            >
              <TypeAnimation
                key={i18n.language}
                sequence={searchExamples}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </button>
        ) : (
          <div className="w-full h-full min-w-0">
            <input
              type="text"
              placeholder={t("header.searchPlaceholder")}
              autoFocus
              value={searchText}
              onChange={handleOnChange}
              id="search-inp"
              dir={isArabic ? "rtl" : "ltr"}
              className="
                bg-transparent
                w-full h-full min-w-0 max-w-full
                px-2 outline-none truncate
                dark:text-yellow-300
                text-sm min-[300px]:text-base
                placeholder:text-gray-500
                dark:placeholder:text-gray-300
              "
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
