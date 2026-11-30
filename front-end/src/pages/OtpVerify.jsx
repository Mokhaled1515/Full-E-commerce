
// import React, { useEffect, useRef, useState } from "react";
// import toast from "react-hot-toast";
// import Axios from "../utils/Axios.js";
// import SummaryApi from "../components/Common/SummerCommon.js";
// import AxiosToastError from "../utils/AxiosToatsError.js";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { MdOutlineMarkEmailRead } from "react-icons/md";
// import { IoArrowBackOutline } from "react-icons/io5";

// const OtpVerification = () => {
//   const [data, setData] = useState(["", "", "", "", "", ""]);
//   const navigate = useNavigate();
//   const inputRef = useRef([]);
//   const location = useLocation();

//   useEffect(() => {
//     if (!location?.state?.email) {
//       navigate("/forgot-password");
//     }
//   }, [location, navigate]);

//   const valideValue = data.every((el) => el.trim() !== "");

//   const handleChange = (value, index) => {
//     const newData = [...data];

//     if (/^\d+$/.test(value)) {
//       const digits = value.split("").slice(0, 6 - index);

//       digits.forEach((digit, i) => {
//         newData[index + i] = digit;
//       });

//       setData(newData);

//       const nextIndex = Math.min(index + digits.length, 5);
//       inputRef.current[nextIndex]?.focus();
//     } else if (value === "") {
//       newData[index] = "";
//       setData(newData);
//     }
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace" && !data[index] && index > 0) {
//       inputRef.current[index - 1]?.focus();
//     }

//     if (e.key === "ArrowLeft" && index > 0) {
//       inputRef.current[index - 1]?.focus();
//     }

//     if (e.key === "ArrowRight" && index < 5) {
//       inputRef.current[index + 1]?.focus();
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await Axios({
//         ...SummaryApi.forgot_password_verify,
//         data: {
//           otp: data.join(""),
//           email: location?.state?.email,
//         },
//       });

//       if (response.data.error) {
//         toast.error(response.data.message);
//       }

//       if (response.data.success) {
//         toast.success(response.data.message);

//         setData(["", "", "", "", "", ""]);

//         navigate("/reset-password", {
//           state: {
//             data: response.data,
//             email: location?.state?.email,
//           },
//         });
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     }
//   };

//   return (
//     <section className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-neutral-950 transition-colors duration-300">
//       <div className="w-full max-w-md mx-auto">

//         {/* Main Card */}
//         <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xl shadow-gray-200/60 dark:shadow-black/20 rounded-2xl p-6 sm:p-9 transition-colors duration-300">

//           {/* Back Button */}
//           <Link
//             to="/forgot-password"
//             className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-green-700 dark:hover:text-blue-500 transition-colors mb-7"
//           >
//             <IoArrowBackOutline size={18} />
//             Back
//           </Link>

//           {/* Icon */}
//           <div className="flex justify-center mb-5">
//             <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-green-50 dark:bg-blue-500/10 text-green-700 dark:text-blue-500">
//               <MdOutlineMarkEmailRead size={34} />
//             </div>
//           </div>

//           {/* Heading */}
//           <div className="text-center mb-8">
//             <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-3">
//               Verify Your Email
//             </h1>

//             <p className="text-sm text-gray-500 dark:text-gray-400 leading-6">
//               We've sent a verification code to your email address.
//               Please enter the 6-digit code below.
//             </p>

//             {location?.state?.email && (
//               <p className="text-sm font-semibold text-green-700 dark:text-blue-500 mt-3 break-all">
//                 {location.state.email}
//               </p>
//             )}
//           </div>

//           {/* OTP Form */}
//           <form onSubmit={handleSubmit} className="w-full">

//             <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
//               Verification Code
//             </label>

//             <div className="flex items-center justify-center gap-2 sm:gap-3 mb-7" dir="ltr">
//               {data.map((element, index) => (
//                 <input
//                   key={"otp" + index}
//                   type="text"
//                   inputMode="numeric"
//                   autoComplete={index === 0 ? "one-time-code" : "off"}
//                   ref={(ref) => {
//                     inputRef.current[index] = ref;
//                   }}
//                   value={element}
//                   onChange={(e) => handleChange(e.target.value, index)}
//                   onKeyDown={(e) => handleKeyDown(e, index)}
//                   maxLength={6}
//                   className="w-full max-w-[52px] h-14 sm:h-16 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-gray-800 dark:text-white text-center text-xl sm:text-2xl font-bold outline-none transition-all duration-200 focus:border-green-600 dark:focus:border-blue-600 focus:ring-4 dark:focus:ring-blue-500/10 focus:ring-green-500/10"
//                 />
//               ))}
//             </div>

//             <button
//               disabled={!valideValue}
//               className={`w-full py-3.5 rounded-xl font-bold text-white tracking-wide transition-all duration-300 ${
//                 valideValue
//                   ? "bg-green-700 dark:bg-blue-600 hover:bg-green-800 dark:hover:bg-blue-800 active:scale-[0.98] shadow-lg dark:shadow-blue-700/20 shadow-green-700/20 cursor-pointer"
//                   : "bg-gray-300 dark:bg-neutral-700 cursor-not-allowed text-gray-500 dark:text-gray-400"
//               }`}
//             >
//               Verify OTP
//             </button>
//           </form>

//           {/* Footer */}
//           <div className="mt-7 pt-6 border-t border-gray-100 dark:border-neutral-800 text-center">
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               Already have an account?{" "}
//               <Link
//                 to="/login"
//                 className="font-bold text-green-700 dark:text-blue-500 hover:text-green-800 dark:hover:text-blue-400 transition-colors"
//               >
//                 Login
//               </Link>
//             </p>
//           </div>
//         </div>

//         <p className="text-center text-xs text-gray-400 dark:text-neutral-600 mt-6">
//           Your security is our priority.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default OtpVerification;









import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Axios from "../utils/Axios.js";
import SummaryApi from "../components/Common/SummerCommon.js";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { IoArrowBackOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";

const OtpVerification = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [data, setData] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const inputRef = useRef([]);
  const location = useLocation();

  const email = location?.state?.email;

  useEffect(() => {
    if (!email) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, navigate]);

  const valideValue = data.every((el) => el.trim() !== "");

  const handleChange = (value, index) => {
    const newData = [...data];

    if (/^\d+$/.test(value)) {
      const digits = value.split("").slice(0, 6 - index);

      digits.forEach((digit, i) => {
        newData[index + i] = digit;
      });

      setData(newData);

      const nextIndex = Math.min(index + digits.length, 5);
      inputRef.current[nextIndex]?.focus();
    } else if (value === "") {
      newData[index] = "";
      setData(newData);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !data[index] && index > 0) {
      inputRef.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRef.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRef.current[index + 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!valideValue || loading || !email) return;

    setLoading(true);

    try {
      const response = await Axios({
        ...SummaryApi.forgot_password_verify,
        data: {
          otp: data.join(""),
          email,
        },
      });

      if (response.data.error) {
        toast.error(t("otpVerification.invalidCode"));
        return;
      }

      if (response.data.success) {
        toast.success(t("otpVerification.verifySuccess"));

        setData(["", "", "", "", "", ""]);

        navigate("/reset-password", {
          state: {
            data: response.data,
            email,
          },
        });
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      toast.error(t("otpVerification.verifyFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-neutral-950 transition-colors duration-300"
    >
      <div className="w-full max-w-md mx-auto">

        {/* Main Card */}
        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xl shadow-gray-200/60 dark:shadow-black/20 rounded-2xl p-6 sm:p-9 transition-colors duration-300">

          {/* Back Button */}
          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-green-700 dark:hover:text-blue-500 transition-colors mb-7"
          >
            {isArabic ? (
              <IoArrowBackOutline size={18} className="rotate-180" />
            ) : (
              <IoArrowBackOutline size={18} />
            )}
            {t("otpVerification.back")}
          </Link>

          {/* Icon */}
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-green-50 dark:bg-blue-500/10 text-green-700 dark:text-blue-500">
              <MdOutlineMarkEmailRead size={34} />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-3">
              {t("otpVerification.title")}
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400 leading-6">
              {t("otpVerification.description")}
            </p>

            {email && (
              <p
                dir="ltr"
                className="text-sm font-semibold text-green-700 dark:text-blue-500 mt-3 break-all"
              >
                {email}
              </p>
            )}
          </div>

          {/* OTP Form */}
          <form onSubmit={handleSubmit} className="w-full">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              {t("otpVerification.codeLabel")}
            </label>

            <div
              className="flex items-center justify-center gap-2 sm:gap-3 mb-7"
              dir="ltr"
            >
              {data.map((element, index) => (
                <input
                  key={"otp" + index}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  ref={(ref) => {
                    inputRef.current[index] = ref;
                  }}
                  value={element}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  maxLength={6}
                  aria-label={t("otpVerification.digitLabel", {
                    number: index + 1,
                  })}
                  className="w-full max-w-[52px] h-14 sm:h-16 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-gray-800 dark:text-white text-center text-xl sm:text-2xl font-bold outline-none transition-all duration-200 focus:border-green-600 dark:focus:border-blue-600 focus:ring-4 dark:focus:ring-blue-500/10 focus:ring-green-500/10"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={!valideValue || loading}
              className={`w-full py-3.5 rounded-xl font-bold text-white tracking-wide transition-all duration-300 ${valideValue && !loading
                ? "bg-green-700 dark:bg-blue-600 hover:bg-green-800 dark:hover:bg-blue-800 active:scale-[0.98] shadow-lg dark:shadow-blue-700/20 shadow-green-700/20 cursor-pointer"
                : "bg-gray-300 dark:bg-neutral-700 cursor-not-allowed text-gray-500 dark:text-gray-400"
                }`}
            >
              {loading
                ? t("otpVerification.verifying")
                : t("otpVerification.verifyButton")}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-7 pt-6 border-t border-gray-100 dark:border-neutral-800 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t("otpVerification.haveAccount")}{" "}
              <Link
                to="/login"
                className="font-bold text-green-700 dark:text-blue-500 hover:text-green-800 dark:hover:text-blue-400 transition-colors"
              >
                {t("otpVerification.login")}
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 dark:text-neutral-600 mt-6">
          {t("otpVerification.securityMessage")}
        </p>
      </div>
    </section>
  );
};

export default OtpVerification;



