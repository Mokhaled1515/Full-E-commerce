
// import React, { useEffect, useState } from "react";
// import { FaRegEnvelope } from "react-icons/fa6";
// import toast from "react-hot-toast";
// import Axios from "../utils/Axios.js";
// import SummaryApi from "../components/Common/SummerCommon.js";
// import AxiosToastError from "../utils/AxiosToatsError.js";
// import { Link, useNavigate } from "react-router-dom";
// import Aos from "aos";
// import "aos/dist/aos.css";

// const ForgotPassword = () => {
//   useEffect(() => {
//     Aos.init({
//       duration: 600,
//       once: true,
//       offset: 30,
//     });
//   }, []);

//   const [data, setData] = useState({
//     email: "",
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setData((preve) => ({
//       ...preve,
//       [name]: value,
//     }));
//   };

//   const valideValue = Object.values(data).every((el) => el.trim());

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await Axios({
//         ...SummaryApi.forgot_password,
//         data: data,
//       });

//       if (response.data.error) {
//         toast.error(response.data.message);
//       }

//       if (response.data.success) {
//         toast.success(response.data.message);

//         navigate("/verify-otp", {
//           state: data,
//         });

//         setData({
//           email: "",
//         });
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     }
//   };

//   return (
//     <section
//       className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-8 sm:px-6 lg:py-12"
//       data-aos="zoom-in"
//       data-aos-duration="600"
//     >
//       <div className="w-full max-w-[480px] mx-auto">
//         <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#111111] shadow-xl shadow-black/5 dark:shadow-black/30 px-5 py-8 sm:px-8 sm:py-10">

//           {/* Decorative Background */}
//           <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-500/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
//           <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-500/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

//           {/* Heading */}
//           <div className="relative text-center mb-8">

//             <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-50 dark:bg-blue-500/10 flex items-center justify-center">
//               <FaRegEnvelope
//                 className="text-green-700 dark:text-blue-800"
//                 size={27}
//               />
//             </div>

//             <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-wide">
//               Forgot Password?
//             </h1>

//             <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
//               Don't worry! Enter your registered email address and we'll send
//               you a verification code to reset your password.
//             </p>

//             <div className="w-14 h-1 bg-green-600 dark:bg-blue-500 rounded-full mx-auto mt-5"></div>
//           </div>

//           {/* Form */}
//           <form
//             className="relative grid gap-5"
//             onSubmit={handleSubmit}
//           >
//             <div className="grid gap-2">
//               <label
//                 htmlFor="email"
//                 className="text-sm font-semibold text-gray-700 dark:text-gray-200"
//               >
//                 Email Address
//               </label>

//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 autoFocus
//                 autoComplete="email"
//                 required
//                 value={data.email}
//                 onChange={handleChange}
//                 placeholder="Enter your registered email"
//                 className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.06] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-all duration-200 focus:border-green-600 dark:focus:border-blue-600 focus:ring-2 focus:ring-green-600/15"
//               />
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={!valideValue}
//               className={`w-full h-12 mt-2 rounded-xl text-white font-bold tracking-wide transition-all duration-300 ${valideValue
//                   ? "bg-green-700 hover:bg-green-600 hover:shadow-lg dark:bg-blue-700 dark:hover:bg-blue-900 hover:shadow-green-700/20 active:scale-[0.98] cursor-pointer"
//                   : "bg-gray-400 dark:bg-gray-700 cursor-not-allowed opacity-70"
//                 }`}
//             >
//               Send Verification Code
//             </button>
//           </form>

//           {/* Login Link */}
//           <div className="relative mt-7 pt-6 border-t border-gray-200 dark:border-white/10 text-center">
//             <p className="text-sm text-gray-600 dark:text-gray-400">
//               Remember your password?{" "}
//               <Link
//                 to="/login"
//                 className="font-bold text-green-700 dark:text-blue-400 hover:text-green-600 dark:hover:text-blue-300 transition-colors"
//               >
//                 Login
//               </Link>
//             </p>
//           </div>
//         </div>

//         <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-5">
//           Your account security matters to us.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default ForgotPassword;













import React, { useEffect, useState } from "react";
import { FaRegEnvelope } from "react-icons/fa6";
import toast from "react-hot-toast";
import Axios from "../utils/Axios.js";
import SummaryApi from "../components/Common/SummerCommon.js";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Aos from "aos";
import "aos/dist/aos.css";

const ForgotPassword = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  useEffect(() => {
    Aos.init({
      duration: 600,
      once: true,
      offset: 30,
    });
  }, []);

  const [data, setData] = useState({
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const valideValue = Object.values(data).every((el) => el.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!valideValue || loading) return;

    setLoading(true);

    try {
      const response = await Axios({
        ...SummaryApi.forgot_password,
        data,
      });

      if (response.data.error) {
        toast.error(t("forgotPassword.requestError"));
        return;
      }

      if (response.data.success) {
        toast.success(t("forgotPassword.requestSuccess"));

        navigate("/verify-otp", {
          state: data,
        });

        setData({
          email: "",
        });
      }
    } catch (error) {
      console.error("Forgot password error:", error);
      toast.error(t("forgotPassword.requestFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-8 sm:px-6 lg:py-12"
      data-aos="zoom-in"
      data-aos-duration="600"
    >
      <div className="w-full max-w-[480px] mx-auto">
        <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#111111] shadow-xl shadow-black/5 dark:shadow-black/30 px-5 py-8 sm:px-8 sm:py-10">

          {/* Decorative Background */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-500/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-500/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Heading */}
          <div className="relative text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-50 dark:bg-blue-500/10 flex items-center justify-center">
              <FaRegEnvelope
                className="text-green-700 dark:text-blue-400"
                size={27}
              />
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-wide">
              {t("forgotPassword.title")}
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
              {t("forgotPassword.description")}
            </p>

            <div className="w-14 h-1 bg-green-600 dark:bg-blue-500 rounded-full mx-auto mt-5"></div>
          </div>

          {/* Form */}
          <form className="relative grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                {t("forgotPassword.emailLabel")}
              </label>

              <input
                type="email"
                id="email"
                name="email"
                autoFocus
                autoComplete="email"
                required
                dir="ltr"
                value={data.email}
                onChange={handleChange}
                placeholder={t("forgotPassword.emailPlaceholder")}
                className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.06] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-all duration-200 focus:border-green-600 dark:focus:border-blue-600 focus:ring-2 focus:ring-green-600/15"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!valideValue || loading}
              className={`w-full h-12 mt-2 rounded-xl text-white font-bold tracking-wide transition-all duration-300 ${
                valideValue && !loading
                  ? "bg-green-700 hover:bg-green-600 hover:shadow-lg dark:bg-blue-700 dark:hover:bg-blue-600 hover:shadow-green-700/20 active:scale-[0.98] cursor-pointer"
                  : "bg-gray-400 dark:bg-gray-700 cursor-not-allowed opacity-70"
              }`}
            >
              {loading
                ? t("forgotPassword.sending")
                : t("forgotPassword.sendCode")}
            </button>
          </form>

          {/* Login Link */}
          <div className="relative mt-7 pt-6 border-t border-gray-200 dark:border-white/10 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t("forgotPassword.rememberPassword")}{" "}
              <Link
                to="/login"
                className="font-bold text-green-700 dark:text-blue-400 hover:text-green-600 dark:hover:text-blue-300 transition-colors"
              >
                {t("forgotPassword.login")}
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-5">
          {t("forgotPassword.securityMessage")}
        </p>
      </div>
    </section>
  );
};

export default ForgotPassword;
