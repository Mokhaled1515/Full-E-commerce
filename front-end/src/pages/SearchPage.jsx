// import React, { useEffect, useState } from 'react'
// import CardLoading from '../components/CardLoading'
// import SummaryApi from '../components/Common/SummerCommon'
// import Axios from '../utils/Axios'
// import AxiosToastError from '../utils/AxiosToatsError'
// import CartProduct from '../components/CartProduct'
// import InfiniteScroll from 'react-infinite-scroll-component'
// import { useLocation } from 'react-router-dom'
// import noThingImage from '../assets/nothing here yet.webp'
// const SearchPage = () => {


//   const [data,setData] = useState([])
//   const [loading,setLoading] = useState(true)
//   const LoadingArrayCard = new Array(10).fill(null)
//   const [page,setPage] = useState(1)
//   const [totalPage,setTotalpage] = useState(1)
//   const params = useLocation()
//   const searchText = params?.search?.slice(3)
  

//   const fetchData = async ()=>{
//     try{
//       setLoading(true)
//     const response = await Axios({
//       ...SummaryApi.searchProduct,
//       data : {
//         search : searchText,
//         page: page,
//       }
//     })
//     const {data : responseData} = response

//     if(responseData.success){
//       if(responseData.page == 1){
//         setData(responseData.data)
//       }else{
//         setData((preve)=>{
//           return[
//             ...preve,
//             ...responseData.data
//           ]
//         })  
//       }
//       setTotalpage(responseData.totalPage)
//       // console.log(responseData)
//     }
//     }
//     catch(error){
//       AxiosToastError(error)
//     } finally{
//       setLoading(false)
//     }
//   }
 
//   useEffect(()=>{
//     fetchData()
//   },[page,searchText])
//   // console.log("page", page)

//   const handleFetchMore = ()=>{
//     if(totalPage > page){
//       setPage(preve => preve +1)
//     }
//   }

//   return (
//     <section className='dark:text-white bg-white dark:bg-black'>
//       <div className='container mx-auto p-4'>
//         <p className='font-semibold'>Search Results: {data.length}</p>
//         <InfiniteScroll
//           dataLength={data.length}
//           hasMore={true}
//           next={handleFetchMore}
//           >
//         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 py-4 gap-4'>
          

       
//           {
//             data.map((p,index)=>{
//               return(
//                 <CartProduct data={p} key={p?._id +"searchProduct"+index}/>
//               )
//             })
//           }

          

        

//           {/* loadind data */}

//           {
//             loading && (
//               LoadingArrayCard.map((_,index)=>{
//                 return(
//                   <CardLoading key={"loadingsearchpage"+index}/>
//                 )
//               })
//             )
//           }
//         </div>
//         </InfiniteScroll>

//         {
//             // no data
//             !data[0] && !loading && (
//               <div className='flex flex-col justify-center items-center w-full mx-auto'>
//                 <img
//                  src={noThingImage}
//                  alt=""
//                  className='w-full h-full max-w-xs max-h-xs block'
                 
//                  />
//                  <p className='dark:text-neutral-500 font-semibold my-2'>No Data found</p>
//               </div>
//             )
//           }

//       </div>
//     </section>
//   )
// }

// export default SearchPage












import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";

import CardLoading from "../components/CardLoading";
import SummaryApi from "../components/Common/SummerCommon";
import Axios from "../utils/Axios";
import AxiosToastError from "../utils/AxiosToatsError";
import CartProduct from "../components/CartProduct";
import noThingImage from "../assets/nothing here yet.webp";

const SearchPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);

  const location = useLocation();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  // Read the search query from the URL
  const searchText =
    new URLSearchParams(location.search).get("q")?.trim() || "";

  const previousSearch = useRef(searchText);

  const LoadingArrayCard = new Array(10).fill(null);

  useEffect(() => {
    let cancelled = false;

    // Reset pagination and old results when search text changes
    if (previousSearch.current !== searchText) {
      previousSearch.current = searchText;

      setData([]);
      setTotalPage(1);

      if (page !== 1) {
        setPage(1);
        setLoading(false);
        return;
      }
    }

    const fetchData = async () => {
      try {
        setLoading(true);

        const response = await Axios({
          ...SummaryApi.searchProduct,
          data: {
            search: searchText,
            page,
          },
        });

        if (cancelled) return;

        const responseData = response.data;

        if (responseData.success) {
          const products = responseData.data || [];

          if (page === 1) {
            setData(products);
          } else {
            setData((previous) => [...previous, ...products]);
          }

          setTotalPage(Number(responseData.totalPage) || 1);
        }
      } catch (error) {
        if (!cancelled) {
          AxiosToastError(error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [page, searchText]);

  const handleFetchMore = () => {
    if (!loading && page < totalPage) {
      setPage((previous) => previous + 1);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-gray-50 py-5 text-gray-800 transition-colors dark:bg-neutral-950 dark:text-white"
    >
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white sm:text-2xl">
              {t("searchPage.title")}
            </h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-neutral-400">
              {t("searchPage.resultsCount", { count: data.length })}
            </p>
          </div>

          {searchText && (
            <div className="max-w-full rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400">
              <span className="me-1">{t("searchPage.searchingFor")}</span>
              <span className="break-all">{searchText}</span>
            </div>
          )}
        </div>

        {/* Products */}
        <InfiniteScroll
          dataLength={data.length}
          hasMore={page < totalPage}
          next={handleFetchMore}
          scrollThreshold={0.8}
        >
          <div className="grid grid-cols-1 gap-4 py-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {data.map((product, index) => (
              <CartProduct
                data={product}
                key={product?._id || `searchProduct-${index}`}
              />
            ))}

            {loading &&
              LoadingArrayCard.map((_, index) => (
                <CardLoading key={`loadingsearchpage-${index}`} />
              ))}
          </div>
        </InfiniteScroll>

        {/* Empty State */}
        {!data.length && !loading && (
          <div className="flex min-h-[55vh] flex-col items-center justify-center py-10 text-center">
            <img
              src={noThingImage}
              alt={t("searchPage.noResultsImage")}
              className="block h-auto w-full max-w-[260px] object-contain"
            />

            <h2 className="mt-4 text-lg font-bold text-gray-700 dark:text-neutral-200">
              {t("searchPage.noResults")}
            </h2>

            <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-neutral-400">
              {t("searchPage.tryAnotherSearch")}
            </p>
          </div>
        )}

        {/* End of results */}
        {!!data.length && page >= totalPage && !loading && (
          <p className="py-6 text-center text-sm text-gray-400 dark:text-neutral-500">
            {t("searchPage.endOfResults")}
          </p>
        )}
      </div>
    </section>
  );
};

export default SearchPage;
