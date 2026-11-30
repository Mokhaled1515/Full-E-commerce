
// import React, { useEffect, useState } from "react";
// import { IoEyeOffSharp, IoEye } from "react-icons/io5";
// import toast from "react-hot-toast";
// import Axios from "../utils/Axios";
// import SummaryApi from "../components/Common/SummerCommon";
// import AxiosToastError from "../utils/AxiosToatsError";
// import { Link, useNavigate } from "react-router-dom";
// import Aos from "aos";
// import "aos/dist/aos.css";

// const Rigester = () => {
//   useEffect(() => {
//     Aos.init({
//       duration: 600,
//       once: true,
//       offset: 30,
//     });
//   }, []);

//   const [data, setData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [showpassword, setshowpassword] = useState(false);
//   const [showConfirm, SetShowConfirm] = useState(false);

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setData((preve) => ({
//       ...preve,
//       [name]: value,
//     }));
//   };

//   const validValue = Object.values(data).every((el) => el.trim());

//   const habdleSubmit = async (e) => {
//     e.preventDefault();

//     if (data.password !== data.confirmPassword) {
//       toast.error("Password and confirm password must be same");
//       return;
//     }

//     try {
//       const response = await Axios({
//         ...SummaryApi.register,
//         data: data,
//       });

//       if (response.data.error) {
//         toast.error(response.data.message);
//       }

//       if (response.data.success) {
//         toast.success(response.data.message);

//         setData({
//           name: "",
//           email: "",
//           password: "",
//           confirmPassword: "",
//         });

//         navigate("/login");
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
//         <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#111111] shadow-xl shadow-black/5 dark:shadow-black/30 px-5 py-7 sm:px-8 sm:py-9">

//           {/* Decorative Background */}
//           <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
//           <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

//           {/* Heading */}
//           <div className="relative text-center mb-8">
//             <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-wide">
//               Create Account
//             </h1>

//             <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
//               Welcome to{" "}
//               <span className="text-green-600 dark:text-blue-400 font-semibold">
//                 NOURY
//               </span>
//               . Create your account to get started.
//             </p>

//             <div className="w-14 h-1 bg-green-600 dark:bg-blue-600 rounded-full mx-auto mt-4"></div>
//           </div>

//           {/* Form */}
//           <form
//             className="relative grid gap-5"
//             onSubmit={habdleSubmit}
//           >
//             {/* Name */}
//             <div className="grid gap-2">
//               <label
//                 htmlFor="name"
//                 className="text-sm font-semibold text-gray-700 dark:text-gray-200"
//               >
//                 Full Name
//               </label>

//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 autoFocus
//                 autoComplete="name"
//                 required
//                 value={data.name}
//                 onChange={handleChange}
//                 placeholder="Enter your full name"
//                 className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.06] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-all duration-200 focus:border-green-600 dark:focus:border-blue-600 focus:ring-2 focus:ring-green-600/15"
//               />
//             </div>

//             {/* Email */}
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
//                 autoComplete="email"
//                 required
//                 value={data.email}
//                 onChange={handleChange}
//                 placeholder="Enter your email"
//                 className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.06] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-all duration-200 focus:border-green-600 dark:focus:border-blue-600 focus:ring-2 focus:ring-green-600/15"
//               />
//             </div>

//             {/* Password */}
//             <div className="grid gap-2">
//               <label
//                 htmlFor="password"
//                 className="text-sm font-semibold text-gray-700 dark:text-gray-200"
//               >
//                 Password
//               </label>

//               <div className="flex items-center h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.06] transition-all duration-200 focus-within:border-green-600 dark:focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-green-600/15">
//                 <input
//                   type={showpassword ? "text" : "password"}
//                   id="password"
//                   name="password"
//                   autoComplete="new-password"
//                   required
//                   value={data.password}
//                   onChange={handleChange}
//                   placeholder="Enter your password"
//                   className="w-full h-full bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setshowpassword((prev) => !prev)}
//                   className="ml-3 text-gray-400 hover:text-green-600 dark:hover:text-blue-400 cursor-pointer transition-colors"
//                   aria-label={showpassword ? "Hide password" : "Show password"}
//                 >
//                   {showpassword ? (
//                     <IoEye size={20} />
//                   ) : (
//                     <IoEyeOffSharp size={20} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Confirm Password */}
//             <div className="grid gap-2">
//               <label
//                 htmlFor="confirmPassword"
//                 className="text-sm font-semibold text-gray-700 dark:text-gray-200"
//               >
//                 Confirm Password
//               </label>

//               <div className="flex items-center h-12 px-4 rounded-xl border dark:focus-within:border-blue-600 border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.06] transition-all duration-200 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-600/15">
//                 <input
//                   type={showConfirm ? "text" : "password"}
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   autoComplete="new-password"
//                   required
//                   value={data.confirmPassword}
//                   onChange={handleChange}
//                   placeholder="Confirm your password"
//                   className="w-full h-full bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => SetShowConfirm((prev) => !prev)}
//                   className="ml-3 text-gray-400 hover:text-green-600 dark:hover:text-blue-400 cursor-pointer transition-colors"
//                   aria-label={showConfirm ? "Hide password" : "Show password"}
//                 >
//                   {showConfirm ? (
//                     <IoEye size={20} />
//                   ) : (
//                     <IoEyeOffSharp size={20} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Register Button */}
//             <button
//               type="submit"
//               disabled={!validValue}
//               className={`w-full h-12 mt-2 rounded-xl text-white font-bold tracking-wide transition-all duration-300 ${validValue
//                 ? "bg-green-700 hover:bg-green-600 dark:bg-cyan-700 dark:hover:bg-cyan-900 hover:shadow-lg hover:shadow-green-700/20 dark:hover:shadow-blue-700/20 active:scale-[0.98] cursor-pointer"
//                 : "bg-gray-400 dark:bg-gray-700 cursor-not-allowed opacity-70"
//                 }`}
//             >
//               Create Account
//             </button>
//           </form>

//           {/* Login Link */}
//           <div className="relative mt-7 pt-6 border-t border-gray-200 dark:border-white/10 text-center">
//             <p className="text-sm text-gray-600 dark:text-gray-400">
//               Already have an account?{" "}
//               <Link
//                 to="/login"
//                 className="font-bold text-green-700 dark:text-blue-400 hover:text-green-600 dark:hover:text-blue-600 transition-colors"
//               >
//                 Login
//               </Link>
//             </p>
//           </div>
//         </div>

//         <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-5">
//           Join NOURY and discover a better shopping experience.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default Rigester;








import React, { useEffect, useState } from "react";
import { IoEyeOffSharp, IoEye } from "react-icons/io5";
import { FiUser, FiMail, FiLock, FiUserPlus } from "react-icons/fi";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import AxiosToastError from "../utils/AxiosToatsError";

import Aos from "aos";
import "aos/dist/aos.css";

const Rigester = () => {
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
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validValue = Object.values(data).every((el) => el.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (data.password !== data.confirmPassword) {
      toast.error(t("register.passwordMismatch"));
      return;
    }

    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.register,
        data: data,
      });

      if (response.data.error) {
        toast.error(
          response.data.message || t("register.registerFailed")
        );
      }

      if (response.data.success) {
        toast.success(
          response.data.message || t("register.registerSuccess")
        );

        setData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

        navigate("/login");
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="
        flex min-h-[calc(100vh-80px)] w-full
        items-center justify-center
        bg-gray-50 px-4 py-8
        transition-colors duration-300
        dark:bg-neutral-950
        sm:px-6 lg:py-12
      "
      data-aos="zoom-in"
      data-aos-duration="600"
    >
      <div className="mx-auto w-full max-w-[480px]">
        <div
          className="
            relative overflow-hidden rounded-2xl
            border border-gray-200 bg-white
            px-5 py-7 shadow-xl shadow-black/5
            dark:border-white/10 dark:bg-[#111827]
            dark:shadow-black/30
            sm:px-8 sm:py-9
          "
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -end-24 -top-24 h-48 w-48 rounded-full bg-green-500/10 blur-3xl dark:bg-blue-500/10" />

          <div className="pointer-events-none absolute -bottom-24 -start-24 h-48 w-48 rounded-full bg-green-500/10 blur-3xl dark:bg-blue-500/10" />

          {/* Heading */}
          <div className="relative mb-8 text-center">
            <div
              className="
                mx-auto mb-4 flex h-14 w-14
                items-center justify-center rounded-2xl
                bg-green-50 text-green-600
                dark:bg-blue-500/10 dark:text-blue-400
              "
            >
              <FiUserPlus size={27} />
            </div>

            <h1 className="text-2xl font-bold tracking-wide text-gray-900 dark:text-white sm:text-3xl">
              {t("register.title")}
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
              {t("register.welcome")}{" "}
              <span className="font-bold text-green-600 dark:text-blue-400">
                NOURY
              </span>
              {t("register.description")}
            </p>

            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-green-600 dark:bg-blue-600" />
          </div>

          {/* Form */}
          <form
            className="relative grid gap-5"
            onSubmit={handleSubmit}
          >
            {/* Full Name */}
            <div className="grid gap-2">
              <label
                htmlFor="registerName"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                {t("register.fullName")}
              </label>

              <div
                className="
                  flex h-12 items-center gap-3
                  rounded-xl border border-gray-200
                  bg-gray-50 px-4 transition-all
                  focus-within:border-green-600
                  focus-within:ring-2
                  focus-within:ring-green-600/10
                  dark:border-white/10 dark:bg-white/[0.06]
                  dark:focus-within:border-blue-500
                  dark:focus-within:ring-blue-500/10
                "
              >
                <FiUser
                  size={19}
                  className="shrink-0 text-gray-400"
                />

                <input
                  type="text"
                  id="registerName"
                  name="name"
                  autoComplete="name"
                  required
                  disabled={loading}
                  value={data.name}
                  onChange={handleChange}
                  placeholder={t("register.namePlaceholder")}
                  className="
                    h-full w-full min-w-0 bg-transparent
                    text-sm text-gray-900 outline-none
                    placeholder:text-gray-400
                    disabled:opacity-60
                    dark:text-white
                    dark:placeholder:text-gray-500
                  "
                />
              </div>
            </div>

            {/* Email */}
            <div className="grid gap-2">
              <label
                htmlFor="registerEmail"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                {t("register.email")}
              </label>

              <div
                className="
                  flex h-12 items-center gap-3
                  rounded-xl border border-gray-200
                  bg-gray-50 px-4 transition-all
                  focus-within:border-green-600
                  focus-within:ring-2
                  focus-within:ring-green-600/10
                  dark:border-white/10 dark:bg-white/[0.06]
                  dark:focus-within:border-blue-500
                  dark:focus-within:ring-blue-500/10
                "
              >
                <FiMail
                  size={19}
                  className="shrink-0 text-gray-400"
                />

                <input
                  type="email"
                  id="registerEmail"
                  name="email"
                  autoComplete="email"
                  required
                  disabled={loading}
                  value={data.email}
                  onChange={handleChange}
                  placeholder={t("register.emailPlaceholder")}
                  className="
                    h-full w-full min-w-0 bg-transparent
                    text-sm text-gray-900 outline-none
                    placeholder:text-gray-400
                    disabled:opacity-60
                    dark:text-white
                    dark:placeholder:text-gray-500
                  "
                />
              </div>
            </div>

            {/* Password */}
            <div className="grid gap-2">
              <label
                htmlFor="registerPassword"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                {t("register.password")}
              </label>

              <div
                className="
                  flex h-12 items-center gap-3
                  rounded-xl border border-gray-200
                  bg-gray-50 px-4 transition-all
                  focus-within:border-green-600
                  focus-within:ring-2
                  focus-within:ring-green-600/10
                  dark:border-white/10 dark:bg-white/[0.06]
                  dark:focus-within:border-blue-500
                  dark:focus-within:ring-blue-500/10
                "
              >
                <FiLock
                  size={19}
                  className="shrink-0 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  id="registerPassword"
                  name="password"
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  value={data.password}
                  onChange={handleChange}
                  placeholder={t("register.passwordPlaceholder")}
                  className="
                    h-full w-full min-w-0 bg-transparent
                    text-sm text-gray-900 outline-none
                    placeholder:text-gray-400
                    disabled:opacity-60
                    dark:text-white
                    dark:placeholder:text-gray-500
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="
                    shrink-0 cursor-pointer text-gray-400
                    transition-colors hover:text-green-600
                    dark:hover:text-blue-400
                  "
                  aria-label={
                    showPassword
                      ? t("register.hidePassword")
                      : t("register.showPassword")
                  }
                >
                  {showPassword ? (
                    <IoEye size={20} />
                  ) : (
                    <IoEyeOffSharp size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="grid gap-2">
              <label
                htmlFor="confirmPassword"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                {t("register.confirmPassword")}
              </label>

              <div
                className="
                  flex h-12 items-center gap-3
                  rounded-xl border border-gray-200
                  bg-gray-50 px-4 transition-all
                  focus-within:border-green-600
                  focus-within:ring-2
                  focus-within:ring-green-600/10
                  dark:border-white/10 dark:bg-white/[0.06]
                  dark:focus-within:border-blue-500
                  dark:focus-within:ring-blue-500/10
                "
              >
                <FiLock
                  size={19}
                  className="shrink-0 text-gray-400"
                />

                <input
                  type={showConfirm ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  value={data.confirmPassword}
                  onChange={handleChange}
                  placeholder={t("register.confirmPlaceholder")}
                  className="
                    h-full w-full min-w-0 bg-transparent
                    text-sm text-gray-900 outline-none
                    placeholder:text-gray-400
                    disabled:opacity-60
                    dark:text-white
                    dark:placeholder:text-gray-500
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  className="
                    shrink-0 cursor-pointer text-gray-400
                    transition-colors hover:text-green-600
                    dark:hover:text-blue-400
                  "
                  aria-label={
                    showConfirm
                      ? t("register.hidePassword")
                      : t("register.showPassword")
                  }
                >
                  {showConfirm ? (
                    <IoEye size={20} />
                  ) : (
                    <IoEyeOffSharp size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={!validValue || loading}
              className={`
                mt-2 flex h-12 w-full items-center
                justify-center gap-2 rounded-xl
                font-bold tracking-wide text-white
                transition-all duration-300
                ${validValue && !loading
                  ? "cursor-pointer bg-green-700 hover:bg-green-600 hover:shadow-lg hover:shadow-green-700/20 active:scale-[0.98] dark:bg-blue-700 dark:hover:bg-blue-600 dark:hover:shadow-blue-700/20"
                  : "cursor-not-allowed bg-gray-400 opacity-70 dark:bg-gray-700"
                }
              `}
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  {t("register.creating")}
                </>
              ) : (
                <>
                  <FiUserPlus size={19} />
                  {t("register.createAccount")}
                </>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="relative mt-7 border-t border-gray-200 pt-6 text-center dark:border-white/10">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t("register.haveAccount")}{" "}
              <Link
                to="/login"
                className="
                  font-bold text-green-700
                  transition-colors hover:text-green-600
                  dark:text-blue-400 dark:hover:text-blue-300
                "
              >
                {t("register.login")}
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-gray-500 dark:text-gray-500">
          {t("register.footer")}
        </p>
      </div>
    </section>
  );
};

export default Rigester;
