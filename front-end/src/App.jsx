// import React, { useEffect } from "react";
// import { Outlet, useLocation } from "react-router-dom";
// import Header from "./components/Header";
// import AOS from "aos";
// import Footer from "./components/Footer";
// import toast, { Toaster } from "react-hot-toast";
// import "../src/media.css";
// import fetchUserDetails from "./utils/fetchUserDetails";
// import { setUserDeatils } from "./store/UserSlice";
// import { useDispatch } from "react-redux";
// import { setAllCategory, setAllSubCategory, setLoadingCategory } from "./store/productSlide";
// import Axios from "./utils/Axios";
// import SummaryApi from "./components/Common/SummerCommon";
// import { handleAddItemCart } from "./store/cartProduct";
// import GlobalProvider from "./provider/GlobalProvider";
// import { FaCartShopping } from "react-icons/fa6";
// import CartMobileLink from "./components/CartMobile";


// const App = () => {
//   const daspatch = useDispatch();
//   const location = useLocation()


//   const fetchUser = async () => {
//     const token = localStorage.getItem("accesstoken"); 
//     if (!token) {
//       console.warn("No token found, skipping user fetch");
//       return; 
//     }

//     try {
//       const userData = await fetchUserDetails();
//       if (userData && userData.data) {
//         daspatch(setUserDeatils(userData.data));
//       }
//     } catch (error) {
//       console.error("Error fetching user details:", error);
//     }
//   };










//   const fetchCategory = async () => {
//     try {
//       daspatch(setLoadingCategory(true))
//       const response = await Axios({
//         ...SummaryApi.getCategory
//       })

//       const { data: responseData } = response

//       if (responseData.succuss) {
//         daspatch(setAllCategory(responseData.data));
//       }
//     } catch (error) {
//     } finally {
//       daspatch(setLoadingCategory(false))
//     }
//   };

//   const fetchSubCategory = async () => {
//     try {
//       const response = await Axios({
//         ...SummaryApi.getSubCategory
//       });

//       const { data: responseData } = response
//       if (responseData.success) {
//         daspatch(setAllSubCategory(responseData.data.sort((a, b) => a.name.localeCompare(b.name))))
//       }
//     } catch (error) {
//     } finally {
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//     fetchCategory();
//     fetchSubCategory();
//     // fetchCartItem()
//   }, []);
//   useEffect(() => {
//     AOS.init({
//       duration: 500,
//       easing: "ease-in-out",
//       once: true,
//       offset: 50,
//       delay: 0,
//     });
//   }, []);


//   return (
//     <GlobalProvider className="dark:bg-gray-800">
//       <Header />
//       <main className="min-h-[78vh] dark:bg-neutral-800">
//         <Outlet />
//       </main>
//       <Footer />
//       <Toaster />
//       {
//         location.pathname !== "/cheakout" && (
//           <CartMobileLink />
//         )
//       }


//     </GlobalProvider>
//   );
// };

// export default App;







// import React, { useEffect } from "react";
// import { Outlet, useLocation } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { useTranslation } from "react-i18next";

// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import AOS from "aos";
// import { Toaster } from "react-hot-toast";

// import "../src/media.css";

// import fetchUserDetails from "./utils/fetchUserDetails";
// import { setUserDeatils } from "./store/UserSlice";

// import {
//   setAllCategory,
//   setAllSubCategory,
//   setLoadingCategory,
// } from "./store/productSlide";

// import Axios from "./utils/Axios";
// import SummaryApi from "./components/Common/SummerCommon";

// import GlobalProvider from "./provider/GlobalProvider";
// import CartMobileLink from "./components/CartMobile";

// const App = () => {
//   const dispatch = useDispatch();
//   const location = useLocation();

//   const { i18n } = useTranslation();

//   const isArabic = i18n.language?.startsWith("ar");

//   // Fetch Logged-in User
//   const fetchUser = async () => {
//     const token = localStorage.getItem("accesstoken");

//     if (!token) {
//       return;
//     }

//     try {
//       const userData = await fetchUserDetails();

//       if (userData?.data) {
//         dispatch(setUserDeatils(userData.data));
//       }
//     } catch (error) {
//       console.error("Error fetching user details:", error);
//     }
//   };

//   // Fetch Categories
//   const fetchCategory = async () => {
//     try {
//       dispatch(setLoadingCategory(true));

//       const response = await Axios({
//         ...SummaryApi.getCategory,
//       });

//       const { data: responseData } = response;

//       if (responseData.success || responseData.succuss) {
//         dispatch(setAllCategory(responseData.data || []));
//       }
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//     } finally {
//       dispatch(setLoadingCategory(false));
//     }
//   };

//   // Fetch Subcategories
//   const fetchSubCategory = async () => {
//     try {
//       const response = await Axios({
//         ...SummaryApi.getSubCategory,
//       });

//       const { data: responseData } = response;

//       if (responseData.success) {
//         const subCategories = Array.isArray(responseData.data)
//           ? [...responseData.data]
//           : [];

//         subCategories.sort((a, b) =>
//           (a?.name || "").localeCompare(b?.name || "")
//         );

//         dispatch(setAllSubCategory(subCategories));
//       }
//     } catch (error) {
//       console.error("Error fetching subcategories:", error);
//     }
//   };

//   // Initial Data
//   useEffect(() => {
//     fetchUser();
//     fetchCategory();
//     fetchSubCategory();
//   }, []);

//   // Initialize AOS
//   useEffect(() => {
//     AOS.init({
//       duration: 500,
//       easing: "ease-in-out",
//       once: true,
//       offset: 50,
//       delay: 0,
//     });
//   }, []);

//   // Update Page Direction
//   useEffect(() => {
//     document.documentElement.lang = isArabic ? "ar" : "en";
//     document.documentElement.dir = isArabic ? "rtl" : "ltr";
//   }, [isArabic]);

//   return (
//     <GlobalProvider>
//       <div className="min-h-screen dark:bg-neutral-800">
//         <Header />

//         <main className="min-h-[78vh] dark:bg-neutral-800">
//           <Outlet />
//         </main>

//         <Footer />

//         <Toaster
//           position={isArabic ? "top-left" : "top-right"}
//           reverseOrder={isArabic}
//         />

//         {location.pathname !== "/cheakout" && <CartMobileLink />}
//       </div>
//     </GlobalProvider>
//   );
// };

// export default App;









import React, { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";

import Header from "./components/Header";
import Footer from "./components/Footer";
import AOS from "aos";
import { Toaster } from "react-hot-toast";

import "../src/media.css";

import fetchUserDetails from "./utils/fetchUserDetails";
import { setUserDeatils } from "./store/UserSlice";

import {
  setAllCategory,
  setAllSubCategory,
  setLoadingCategory,
} from "./store/productSlide";

import Axios from "./utils/Axios";
import SummaryApi from "./components/Common/SummerCommon";

import GlobalProvider from "./provider/GlobalProvider";
import CartMobileLink from "./components/CartMobile";

// إنشاء أو استرجاع معرف الزائر
const getVisitorId = () => {
  let visitorId = localStorage.getItem("website_visitor_id");

  if (!visitorId) {
    visitorId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    localStorage.setItem("website_visitor_id", visitorId);
  }

  return visitorId;
};

const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  // منع تسجيل نفس الانتقال مرتين
  const lastTrackedLocation = useRef(null);

  // Fetch Logged-in User
  const fetchUser = async () => {
    const token = localStorage.getItem("accesstoken");

    if (!token) {
      return;
    }

    try {
      const userData = await fetchUserDetails();

      if (userData?.data) {
        dispatch(setUserDeatils(userData.data));
      }
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

  // Fetch Categories
  const fetchCategory = async () => {
    try {
      dispatch(setLoadingCategory(true));

      const response = await Axios({
        ...SummaryApi.getCategory,
      });

      const { data: responseData } = response;

      if (responseData.success || responseData.succuss) {
        dispatch(setAllCategory(responseData.data || []));
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      dispatch(setLoadingCategory(false));
    }
  };

  // Fetch Subcategories
  const fetchSubCategory = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getSubCategory,
      });

      const { data: responseData } = response;

      if (responseData.success) {
        const subCategories = Array.isArray(responseData.data)
          ? [...responseData.data]
          : [];

        subCategories.sort((a, b) =>
          (a?.name || "").localeCompare(b?.name || "")
        );

        dispatch(setAllSubCategory(subCategories));
      }
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }
  };

  // Initial Data
  useEffect(() => {
    fetchUser();
    fetchCategory();
    fetchSubCategory();
  }, []);

  // Track Website Visitors and Page Views
  useEffect(() => {
    const locationKey = location.key || location.pathname;

    if (lastTrackedLocation.current === locationKey) {
      return;
    }

    lastTrackedLocation.current = locationKey;

    const trackVisit = async () => {
      try {
        const visitorId = getVisitorId();

        await Axios.post("/api/analytics/track", {
          visitorId,
          page: location.pathname,
        });
      } catch (error) {
        console.error("Analytics tracking error:", error);
      }
    };

    trackVisit();
  }, [location.key, location.pathname]);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-in-out",
      once: true,
      offset: 50,
      delay: 0,
    });
  }, []);

  // Update Page Direction
  useEffect(() => {
    document.documentElement.lang = isArabic ? "ar" : "en";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [isArabic]);

  return (
    <GlobalProvider>
      <div className="min-h-screen dark:bg-neutral-800">
        <Header />

        <main className="min-h-[78vh] dark:bg-neutral-800">
          <Outlet />
        </main>

        <Footer />

        <Toaster
          position={isArabic ? "top-left" : "top-right"}
          reverseOrder={isArabic}
        />

        {location.pathname !== "/cheakout" && <CartMobileLink />}
      </div>
    </GlobalProvider>
  );
};

export default App;
