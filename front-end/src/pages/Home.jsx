

import React from "react";
import Banner from "../assets/bann.jpg";
import BannerMobile from "../assets/5939551_3075966.jpg";
import { useSelector } from "react-redux";
import { validURLConvert } from "../utils/ValidUrlConverter";
import { useNavigate } from "react-router-dom";
import CategoryWiseProductDisplay from "../components/CategoryWiseProductDisplay";
import { useTranslation } from "react-i18next";

const Home = () => {
  const loadingCategory = useSelector(
    (state) => state.product.loadingCategory
  );

  const categoryData = useSelector(
    (state) => state.product.allCategory
  );

  const subCategoryData = useSelector(
    (state) => state.product.allSubCategory
  );

  const navigate = useNavigate();

  const { i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  // Get category name according to selected language
  const getCategoryName = (category) => {
    if (isArabic) {
      return category?.nameAr || category?.name;
    }

    return category?.nameEn || category?.name;
  };

  const getSubCategoryName = (subcategory) => {
    if (isArabic) {
      return subcategory?.nameAr || subcategory?.name;
    }

    return subcategory?.nameEn || subcategory?.name;
  };

  const handleRedirectProductListpage = (id, cat) => {
    const subcategory = subCategoryData.find((sub) => {
      return sub.category.some((c) => c._id === id);
    });

    if (!subcategory) return;

    const categorySlug = validURLConvert(cat);
    const subCategorySlug = validURLConvert(
      getSubCategoryName(subcategory)
    );

    const url = `/${categorySlug}-${id}/${subCategorySlug}-${subcategory._id}`;

    navigate(url);
  };

  return (
    <section
      id="home"
      className="bg-gray-100 dark:bg-gray-950"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Banner */}
      <div className="w-full">
        <div
          className={`w-full min-h-48 bg-blue-200 ${
            !Banner ? "animate-pulse" : ""
          }`}
        >
          <img
            src={Banner}
            alt="Banner"
            className="hidden lg:block w-full h-auto"
          />

          <img
            src={BannerMobile}
            alt="Banner"
            className="lg:hidden w-full h-auto"
          />
        </div>
      </div>

      {/* Categories */}
      <div
        className="
          container
          mx-auto
          px-2
          min-[300px]:px-3
          sm:px-4
          py-2
          my-2
          grid
          grid-cols-3
          min-[400px]:grid-cols-4
          sm:grid-cols-5
          md:grid-cols-8
          lg:grid-cols-10
          gap-x-2
          gap-y-4
          min-w-0
          max-w-full
        "
      >
        {loadingCategory
          ? new Array(12).fill(null).map((_, index) => (
              <div
                key={index + "loadingcategory"}
                className="
                  bg-gray-100
                  rounded
                  p-2
                  sm:p-4
                  min-h-32
                  sm:min-h-36
                  grid
                  gap-2
                  shadow
                  animate-pulse
                  min-w-0
                  max-w-full
                "
              >
                <div className="bg-blue-200 min-h-20 sm:min-h-24 rounded"></div>
                <div className="bg-blue-200 h-8 rounded"></div>
              </div>
            ))
          : categoryData.map((c) => {
              const categoryName = getCategoryName(c);

              return (
                <div
                  key={c._id + "displayCategory"}
                  className="
                    w-full
                    min-w-0
                    max-w-full
                    cursor-pointer
                    overflow-hidden
                  "
                  onClick={() =>
                    handleRedirectProductListpage(c._id, categoryName)
                  }
                >
                  {/* Image */}
                  <div
                    className="
                      w-full
                      h-20
                      min-[300px]:h-24
                      sm:h-28
                      flex
                      items-center
                      justify-center
                      overflow-hidden
                    "
                  >
                    <img
                      className="
                        max-w-full
                        max-h-full
                        object-contain
                        hover:scale-105
                        transition-transform
                        duration-200
                      "
                      src={c.image}
                      alt={categoryName}
                    />
                  </div>

                  {/* Category Name */}
                  <p
                    className="
                      w-full
                      min-w-0
                      max-w-full
                      text-center
                      text-xs
                      min-[300px]:text-sm
                      mt-2
                      px-1
                      dark:text-cyan-400
                      break-words
                      whitespace-normal
                      leading-tight
                      overflow-wrap-anywhere
                    "
                  >
                    {categoryName}
                  </p>
                </div>
              );
            })}
      </div>

      {/* Category Products */}
      {categoryData.map((c) => (
        <CategoryWiseProductDisplay
          key={c?._id + "CategoryWiseProduct"}
          id={c?._id}
          name={getCategoryName(c)}
          isArabic={isArabic}
        />
      ))}
    </section>
  );
};

export default Home;

