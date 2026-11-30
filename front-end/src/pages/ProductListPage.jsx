


// import React, { useEffect, useState } from "react";
// import Axios from "../utils/Axios";
// import { Link, useParams } from "react-router-dom";
// import SummaryApi from "../components/Common/SummerCommon";
// import AxiosToastError from "../utils/AxiosToatsError";
// import Loading from "../components/Loading";
// import CartProduct from "../components/CartProduct";
// import { useSelector } from "react-redux";
// import { validURLConvert } from "../utils/ValidUrlConverter";
// import { FiPackage, FiShoppingBag } from "react-icons/fi";

// const ProductListPage = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const params = useParams();

//   const AllSubCategory = useSelector(
//     (state) => state.product.allSubCategory
//   );

//   const [DisplaySubCategory, setDisplaySubCategory] = useState([]);

//   // Extract IDs safely from URL
//   const categoryId = params?.category?.split("-").slice(-1)[0];
//   const subCategoryId = params?.subCategory?.split("-").slice(-1)[0];

//   // Extract SubCategory Name
//   const subCategoryParts = params?.subCategory?.split("-") || [];

//   const subCategoryName = subCategoryParts
//     .slice(0, -1)
//     .join(" ");

//   // Fetch Products
//   useEffect(() => {
//     const fetchProductdata = async () => {
//       if (!categoryId || !subCategoryId) return;

//       try {
//         setLoading(true);

//         const response = await Axios({
//           ...SummaryApi.getProductByCategoryAndSubCategory,
//           data: {
//             categoryId,
//             subCategoryId,
//             page: 1,
//             limit: 10000,
//           },
//         });

//         const responseData = response?.data;

//         if (responseData?.success) {
//           setData(responseData.data || []);
//         } else {
//           setData([]);
//         }
//       } catch (error) {
//         AxiosToastError(error);
//         setData([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProductdata();
//   }, [categoryId, subCategoryId]);

//   // Filter SubCategories
//   useEffect(() => {
//     if (!Array.isArray(AllSubCategory)) {
//       setDisplaySubCategory([]);
//       return;
//     }

//     const filteredSubCategories = AllSubCategory.filter((sub) =>
//       sub?.category?.some(
//         (category) => category?._id === categoryId
//       )
//     );

//     setDisplaySubCategory(filteredSubCategories);
//   }, [AllSubCategory, categoryId]);

//   return (
//     <section className="min-h-screen w-full overflow-x-hidden bg-gray-50 dark:bg-gray-950">
//       <div
//         className="
//           container mx-auto
//           grid
//           grid-cols-[82px_minmax(0,1fr)]
//           sm:grid-cols-[160px_minmax(0,1fr)]
//           lg:grid-cols-[230px_minmax(0,1fr)]
//           gap-2 sm:gap-4
//           px-2 sm:px-4
//           py-4
//           items-start
//         "
//       >
//         {/* ================= SUBCATEGORY SIDEBAR ================= */}
//         <aside
//           className="
//             sticky top-24
//             flex flex-col
//             gap-2
//             max-h-[calc(100vh-7rem)]
//             overflow-y-auto
//             overflow-x-hidden
//             rounded-xl
//             border border-gray-200
//             bg-white
//             p-1 sm:p-2
//             shadow-sm
//             dark:border-gray-800
//             dark:bg-neutral-900
//           "
//         >
//           <div className="hidden sm:flex items-center gap-2 px-2 py-3 border-b border-gray-100 dark:border-gray-800">
//             <FiPackage className="text-blue-600 dark:text-blue-400" />
//             <h3 className="font-bold text-sm text-gray-800 dark:text-white">
//               Categories
//             </h3>
//           </div>

//           {DisplaySubCategory.map((sub, index) => {
//             const link = `/${validURLConvert(
//               sub?.category?.[0]?.name
//             )}-${sub?.category?.[0]?._id}/${validURLConvert(
//               sub.name
//             )}-${sub._id}`;

//             const isActive = subCategoryId === sub._id;

//             return (
//               <Link
//                 to={link}
//                 key={sub._id || index}
//                 className={`
//                   group
//                   flex flex-col
//                   sm:flex-row
//                   items-center
//                   justify-center
//                   sm:justify-start
//                   gap-1 sm:gap-3
//                   min-h-[82px] sm:min-h-[68px]
//                   w-full
//                   rounded-xl
//                   border
//                   p-1.5 sm:p-2
//                   transition-all duration-200
//                   ${isActive
//                     ? "border-blue-200 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-500/10"
//                     : "border-transparent hover:border-gray-200 hover:bg-gray-50 dark:hover:border-gray-700 dark:hover:bg-neutral-800"
//                   }
//                 `}
//               >
//                 {/* SubCategory Image */}
//                 <div
//                   className="
//                     flex items-center justify-center
//                     h-10 w-10 sm:h-12 sm:w-12
//                     shrink-0
//                     overflow-hidden
//                     rounded-lg
//                     bg-white
//                     dark:bg-neutral-800
//                   "
//                 >
//                   <img
//                     src={sub.image}
//                     alt={sub.name}
//                     loading="lazy"
//                     className="h-full w-full object-contain"
//                   />
//                 </div>

//                 {/* SubCategory Name */}
//                 <p
//                   className={`
//                     w-full min-w-0
//                     text-center sm:text-left
//                     text-[10px] sm:text-xs lg:text-sm
//                     font-medium
//                     leading-4
//                     line-clamp-2
//                     break-words
//                     ${isActive
//                       ? "text-blue-700 dark:text-blue-400"
//                       : "text-gray-600 dark:text-gray-300"
//                     }
//                   `}
//                 >
//                   {sub.name}
//                 </p>
//               </Link>
//             );
//           })}

//           {DisplaySubCategory.length === 0 && (
//             <p className="py-4 text-center text-[10px] text-gray-400">
//               No categories
//             </p>
//           )}
//         </aside>

//         {/* ================= PRODUCTS SECTION ================= */}
//         <main className="min-w-0 w-full">
      
//           {/* Page Header */}
//           <div
//             className="
//     relative
//     mb-5
//     flex flex-wrap
//     items-center justify-between
//     gap-3
//     rounded-xl
//     border border-gray-200
//     bg-white
//     px-3 sm:px-5
//     py-3 sm:py-4
//     shadow-sm
//     dark:border-gray-800
//     dark:bg-neutral-900
//   "
//           >
//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <span className="h-6 w-1 rounded-full bg-blue-600" />

//                 <h2 className="truncate text-sm sm:text-lg font-bold text-gray-900 dark:text-white capitalize">
//                   {subCategoryName || "Products"}
//                 </h2>
//               </div>

//               <p className="mt-1 pl-3 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
//                 Explore our products
//               </p>
//             </div>

//             {!loading && (
//               <div
//                 className="
//         flex shrink-0 items-center gap-1.5
//         rounded-lg
//         bg-blue-50
//         px-2.5 py-1.5
//         text-[10px] sm:text-xs
//         font-semibold
//         text-blue-700
//         dark:bg-blue-500/10
//         dark:text-blue-400
//       "
//               >
//                 <FiShoppingBag size={13} />
//                 {data.length} Products
//               </div>
//             )}
//           </div>

//           {/* Products Grid */}
//           {data.length > 0 ? (
//             <div
//               className="
//                 grid
//                 grid-cols-1
//                 min-[480px]:grid-cols-2
//                 xl:grid-cols-3
//                 2xl:grid-cols-4
//                 justify-items-center
//                 gap-3 sm:gap-4
//                 p-1 sm:p-2
//               "
//             >
//               {data.map((product) => (
//                 <CartProduct
//                   data={product}
//                   key={product._id}
//                 />
//               ))}
//             </div>
//           ) : !loading ? (
//             /* Empty State */
//             <div
//               className="
//                 flex min-h-[350px]
//                 flex-col items-center justify-center
//                 rounded-2xl
//                 border border-dashed border-gray-300
//                 bg-white
//                 px-4 py-10
//                 text-center
//                 dark:border-gray-700
//                 dark:bg-neutral-900
//               "
//             >
//               <div
//                 className="
//                   flex h-16 w-16
//                   items-center justify-center
//                   rounded-2xl
//                   bg-blue-50
//                   text-blue-600
//                   dark:bg-blue-500/10
//                   dark:text-blue-400
//                 "
//               >
//                 <FiShoppingBag size={30} />
//               </div>

//               <h3 className="mt-4 text-base font-bold text-gray-800 dark:text-white">
//                 No Products Found
//               </h3>

//               <p className="mt-2 max-w-xs text-xs sm:text-sm leading-6 text-gray-500 dark:text-gray-400">
//                 There are currently no products available in this category.
//                 Please check another category.
//               </p>

//               <Link
//                 to="/"
//                 className="
//                   mt-5
//                   rounded-xl
//                   bg-blue-600
//                   px-5 py-2.5
//                   text-sm font-semibold
//                   text-white
//                   transition-colors
//                   hover:bg-blue-700
//                 "
//               >
//                 Back to Home
//               </Link>
//             </div>
//           ) : null}

//           {/* Loading */}
//           {loading && (
//             <div className="flex justify-center py-8">
//               <Loading />
//             </div>
//           )}
//         </main>
//       </div>
//     </section>
//   );
// };

// export default ProductListPage;




import React, { useEffect, useState } from "react";
import Axios from "../utils/Axios";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SummaryApi from "../components/Common/SummerCommon";
import AxiosToastError from "../utils/AxiosToatsError";
import Loading from "../components/Loading";
import CartProduct from "../components/CartProduct";
import { useSelector } from "react-redux";
import { validURLConvert } from "../utils/ValidUrlConverter";
import { FiPackage, FiShoppingBag } from "react-icons/fi";

const ProductListPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const params = useParams();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  const AllSubCategory = useSelector(
    (state) => state.product.allSubCategory
  );

  const [DisplaySubCategory, setDisplaySubCategory] = useState([]);

  // Extract IDs safely from URL
  const categoryId = params?.category?.split("-").slice(-1)[0];
  const subCategoryId = params?.subCategory?.split("-").slice(-1)[0];

  // Extract SubCategory Name
  const subCategoryParts = params?.subCategory?.split("-") || [];

  const subCategoryName = subCategoryParts
    .slice(0, -1)
    .join(" ");

  // Fetch Products
  useEffect(() => {
    const fetchProductdata = async () => {
      if (!categoryId || !subCategoryId) return;

      try {
        setLoading(true);

        const response = await Axios({
          ...SummaryApi.getProductByCategoryAndSubCategory,
          data: {
            categoryId,
            subCategoryId,
            page: 1,
            limit: 10000,
          },
        });

        const responseData = response?.data;

        if (responseData?.success) {
          setData(responseData.data || []);
        } else {
          setData([]);
        }
      } catch (error) {
        AxiosToastError(error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProductdata();
  }, [categoryId, subCategoryId]);

  // Filter SubCategories
  useEffect(() => {
    if (!Array.isArray(AllSubCategory)) {
      setDisplaySubCategory([]);
      return;
    }

    const filteredSubCategories = AllSubCategory.filter((sub) =>
      sub?.category?.some(
        (category) => category?._id === categoryId
      )
    );

    setDisplaySubCategory(filteredSubCategories);
  }, [AllSubCategory, categoryId]);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="
        min-h-screen w-full
        overflow-x-hidden
        bg-gray-50
        dark:bg-gray-950
      "
    >
      <div
        className="
          container mx-auto
          grid
          grid-cols-[82px_minmax(0,1fr)]
          items-start
          gap-2
          px-2 py-4
          sm:grid-cols-[160px_minmax(0,1fr)]
          sm:gap-4 sm:px-4
          lg:grid-cols-[230px_minmax(0,1fr)]
        "
      >
        {/* ================= SUBCATEGORY SIDEBAR ================= */}
        <aside
          className="
            sticky top-24
            flex max-h-[calc(100vh-7rem)]
            flex-col gap-2
            overflow-x-hidden overflow-y-auto
            rounded-xl
            border border-gray-200
            bg-white p-1
            shadow-sm
            sm:p-2
            dark:border-gray-800
            dark:bg-neutral-900
          "
        >
          <div className="hidden items-center gap-2 border-b border-gray-100 px-2 py-3 sm:flex dark:border-gray-800">
            <FiPackage className="text-green-600 dark:text-blue-400" />

            <h3 className="text-sm font-bold text-gray-800 dark:text-white">
              {t("productList.categories")}
            </h3>
          </div>

          {DisplaySubCategory.map((sub, index) => {
            const link = `/${validURLConvert(
              sub?.category?.[0]?.name
            )}-${sub?.category?.[0]?._id}/${validURLConvert(
              sub.name
            )}-${sub._id}`;

            const isActive = subCategoryId === sub._id;

            return (
              <Link
                to={link}
                key={sub._id || index}
                className={`
                  group
                  flex min-h-[82px] w-full
                  flex-col items-center justify-center
                  gap-1
                  rounded-xl border p-1.5
                  transition-all duration-200
                  sm:min-h-[68px]
                  sm:flex-row sm:justify-start sm:gap-3 sm:p-2
                  ${
                    isActive
                      ? "border-green-200 bg-green-50 dark:border-blue-500/30 dark:bg-blue-500/10"
                      : "border-transparent hover:border-gray-200 hover:bg-gray-50 dark:hover:border-gray-700 dark:hover:bg-neutral-800"
                  }
                `}
              >
                {/* SubCategory Image */}
                <div
                  className="
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    overflow-hidden
                    rounded-lg
                    bg-white
                    sm:h-12 sm:w-12
                    dark:bg-neutral-800
                  "
                >
                  <img
                    src={sub.image}
                    alt={sub.name}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* SubCategory Name */}
                <p
                  className={`
                    w-full min-w-0
                    line-clamp-2
                    break-words
                    text-center
                    text-[10px] font-medium
                    leading-4
                    sm:text-start sm:text-xs
                    lg:text-sm
                    ${
                      isActive
                        ? "text-green-700 dark:text-blue-400"
                        : "text-gray-600 dark:text-gray-300"
                    }
                  `}
                >
                  {sub.name}
                </p>
              </Link>
            );
          })}

          {DisplaySubCategory.length === 0 && (
            <p className="py-4 text-center text-[10px] text-gray-400">
              {t("productList.noCategories")}
            </p>
          )}
        </aside>

        {/* ================= PRODUCTS SECTION ================= */}
        <main className="min-w-0 w-full">
          {/* Page Header */}
          <div
            className="
              relative mb-5
              flex flex-wrap
              items-center justify-between
              gap-3
              rounded-xl
              border border-gray-200
              bg-white
              px-3 py-3
              shadow-sm
              sm:px-5 sm:py-4
              dark:border-gray-800
              dark:bg-neutral-900
            "
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="h-6 w-1 rounded-full bg-green-600 dark:bg-blue-500" />

                <h2 className="truncate text-sm font-bold capitalize text-gray-900 sm:text-lg dark:text-white">
                  {subCategoryName || t("productList.products")}
                </h2>
              </div>

              <p className="mt-1 ps-3 text-[10px] text-gray-500 sm:text-xs dark:text-gray-400">
                {t("productList.exploreProducts")}
              </p>
            </div>

            {!loading && (
              <div
                className="
                  flex shrink-0 items-center gap-1.5
                  rounded-lg
                  bg-green-50
                  px-2.5 py-1.5
                  text-[10px] font-semibold
                  text-green-700
                  sm:text-xs
                  dark:bg-blue-500/10
                  dark:text-blue-400
                "
              >
                <FiShoppingBag size={13} />

                {t("productList.productCount", {
                  count: data.length,
                })}
              </div>
            )}
          </div>

          {/* Products Grid */}
          {data.length > 0 ? (
            <div
              className="
                grid
                grid-cols-1
                min-[480px]:grid-cols-2
                xl:grid-cols-3
                2xl:grid-cols-4
                justify-items-center
                gap-3
                p-1
                sm:gap-4 sm:p-2
              "
            >
              {data.map((product) => (
                <CartProduct
                  data={product}
                  key={product._id}
                />
              ))}
            </div>
          ) : !loading ? (
            /* Empty State */
            <div
              className="
                flex min-h-[350px]
                flex-col items-center justify-center
                rounded-2xl
                border border-dashed border-gray-300
                bg-white
                px-4 py-10
                text-center
                dark:border-gray-700
                dark:bg-neutral-900
              "
            >
              <div
                className="
                  flex h-16 w-16
                  items-center justify-center
                  rounded-2xl
                  bg-green-50
                  text-green-600
                  dark:bg-blue-500/10
                  dark:text-blue-400
                "
              >
                <FiShoppingBag size={30} />
              </div>

              <h3 className="mt-4 text-base font-bold text-gray-800 dark:text-white">
                {t("productList.noProducts")}
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-6 text-gray-500 sm:text-sm dark:text-gray-400">
                {t("productList.noProductsDescription")}
              </p>

              <Link
                to="/"
                className="
                  mt-5
                  rounded-xl
                  bg-green-600
                  px-5 py-2.5
                  text-sm font-semibold
                  text-white
                  transition-colors
                  hover:bg-green-700
                  dark:bg-blue-700
                  dark:hover:bg-blue-800
                "
              >
                {t("productList.backHome")}
              </Link>
            </div>
          ) : null}

          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-8">
              <Loading />
            </div>
          )}
        </main>
      </div>
    </section>
  );
};

export default ProductListPage;
