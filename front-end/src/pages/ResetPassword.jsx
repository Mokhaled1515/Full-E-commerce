

// import React, { useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import Axios from "../utils/Axios";
// import { IoEye, IoEyeOffSharp, IoArrowBackOutline } from "react-icons/io5";
// import { MdLockReset } from "react-icons/md";
// import SummaryApi from "../components/Common/SummerCommon";
// import toast from "react-hot-toast";
// import AxiosToastError from "../utils/AxiosToatsError.js";

// const ResetPassword = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [data, setData] = useState({
//     email: "",
//     newpassword: "",
//     confirmpassword: "",
//   });

//   const [showpassword, setshowpassword] = useState(false);
//   const [showConfirmPassword, setshowConfirmPassword] = useState(false);

//   const validValue = Object.values(data).every(
//     (el) => el.trim() !== ""
//   );

//   useEffect(() => {
//     if (!location?.state?.data?.success) {
//       navigate("/");
//       return;
//     }

//     if (location?.state?.email) {
//       setData((prev) => ({
//         ...prev,
//         email: location.state.email,
//       }));
//     }
//   }, [location, navigate]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (data.newpassword !== data.confirmpassword) {
//       toast.error("New Password and Confirm Password must be same.");
//       return;
//     }

//     try {
//       const response = await Axios({
//         ...SummaryApi.resetPassword,
//         data: data,
//       });

//       if (response.data.error) {
//         toast.error(response.data.message);
//       }

//       if (response.data.success) {
//         toast.success(response.data.message);

//         setData({
//           email: "",
//           newpassword: "",
//           confirmpassword: "",
//         });

//         navigate("/login");
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     }
//   };

//   const passwordFieldClass = `
//     w-full bg-transparent outline-none text-gray-800

//     dark:text-white placeholder:text-gray-400
//     dark:placeholder:text-neutral-500 text-sm
//   `;

//   return (
//     <section
//       className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-neutral-950 transition-colors duration-300"
//       data-aos="fade-up"
//       data-aos-duration="500"
//       data-aos-delay="100"
//     >
//       <div className="w-full max-w-md mx-auto">

//         {/* Main Card */}
//         <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xl shadow-gray-200/60 dark:shadow-black/20 rounded-2xl p-6 sm:p-9 transition-colors duration-300">

//           {/* Back Button */}
//           <Link
//             to="/login"
//             className="inline-flex dark:hover:text-blue-700 items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-green-700 transition-colors mb-7"
//           >
//             <IoArrowBackOutline size={18} />
//             Back to Login
//           </Link>

//           {/* Icon */}
//           <div className="flex justify-center mb-5">
//             <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-green-50 dark:bg-blue-500/10 text-green-700 dark:text-blue-500">
//               <MdLockReset size={36} />
//             </div>
//           </div>

//           {/* Heading */}
//           <div className="text-center mb-8">
//             <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-3">
//               Create New Password
//             </h1>

//             <p className="text-sm text-gray-500 dark:text-gray-400 leading-6">
//               Your email has been verified successfully.
//               Please enter your new password below.
//             </p>

//             {data.email && (
//               <p className="text-sm font-semibold text-green-700 dark:text-blue-500 mt-3 break-all">
//                 {data.email}
//               </p>
//             )}
//           </div>

//           {/* Form */}
//           <form
//             className="grid gap-5 w-full"
//             onSubmit={handleSubmit}
//           >

//             {/* New Password */}
//             <div className="grid gap-2">
//               <label
//                 htmlFor="newpassword"
//                 className="text-sm font-semibold text-gray-700 dark:text-gray-300"
//               >
//                 New Password
//               </label>

//               <div className="flex items-center gap-3 px-4 py-3.5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-blue-700 rounded-xl transition-all duration-200 dark:focus-within:border-blue-600 focus-within:border-green-600 focus-within:ring-4 dark:focus-within:ring-blue-500/10 focus-within:ring-green-500/10">
//                 <MdLockReset
//                   size={20}
//                   className="text-gray-400 dark:text-neutral-500 shrink-0"
//                 />

//                 <input
//                   type={showpassword ? "text" : "password"}
//                   id="newpassword"
//                   name="newpassword"
//                   autoComplete="new-password"
//                   className={passwordFieldClass}
//                   value={data.newpassword}
//                   onChange={handleChange}
//                   placeholder="Enter your new password"
//                   required
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setshowpassword((prev) => !prev)}
//                   className="text-gray-400 hover:text-green-700 dark:hover:text-green-500 transition-colors cursor-pointer"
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
//                 htmlFor="confirmpassword"
//                 className="text-sm font-semibold text-gray-700 dark:text-gray-300"
//               >
//                 Confirm Password
//               </label>

//               <div className="flex items-center gap-3 px-4 py-3.5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl transition-all duration-200 dark:focus-within:border-blue-600 focus-within:border-green-600 focus-within:ring-4 dark:focus-within:ring-blue-500/10 focus-within:ring-green-500/10">
//                 <MdLockReset
//                   size={20}
//                   className="text-gray-400 dark:text-neutral-500 shrink-0"
//                 />

//                 <input
//                   type={showConfirmPassword ? "text" : "password"}
//                   id="confirmpassword"
//                   name="confirmpassword"
//                   autoComplete="new-password"
//                   className={passwordFieldClass}
//                   value={data.confirmpassword}
//                   onChange={handleChange}
//                   placeholder="Confirm your new password"
//                   required
//                 />

//                 <button
//                   type="button"
//                   onClick={() =>
//                     setshowConfirmPassword((prev) => !prev)
//                   }
//                   className="text-gray-400 hover:text-green-700 dark:hover:text-green-500 transition-colors cursor-pointer"
//                   aria-label={
//                     showConfirmPassword
//                       ? "Hide password"
//                       : "Show password"
//                   }
//                 >
//                   {showConfirmPassword ? (
//                     <IoEye size={20} />
//                   ) : (
//                     <IoEyeOffSharp size={20} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Password Match */}
//             {data.confirmpassword && (
//               <p
//                 className={`text-xs font-medium ${
//                   data.newpassword === data.confirmpassword
//                     ? "text-green-600 dark:text-blue-500"
//                     : "text-red-500"
//                 }`}
//               >
//                 {data.newpassword === data.confirmpassword
//                   ? "✓ Passwords match"
//                   : "✕ Passwords do not match"}
//               </p>
//             )}

//             {/* Submit */}
//             <button
//               type="submit"
//               disabled={!validValue}
//               className={`w-full py-3.5 rounded-xl font-bold text-white tracking-wide transition-all duration-300 mt-2 ${
//                 validValue
//                   ? "bg-green-700 dark:bg-blue-700 dark:hover:bg-blue-800 hover:bg-green-800 active:scale-[0.98] shadow-lg dark:shadow-blue-700/20 shadow-green-700/20 cursor-pointer"
//                   : "bg-gray-300 dark:bg-neutral-700 cursor-not-allowed text-gray-500 dark:text-gray-400"
//               }`}
//             >
//               Change Password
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

// export default ResetPassword;






import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Axios from "../utils/Axios";
import { IoEye, IoEyeOffSharp, IoArrowBackOutline } from "react-icons/io5";
import { MdLockReset } from "react-icons/md";
import SummaryApi from "../components/Common/SummerCommon";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const location = useLocation();
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    newpassword: "",
    confirmpassword: "",
  });

  const [showpassword, setshowpassword] = useState(false);
  const [showConfirmPassword, setshowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validValue = Object.values(data).every(
    (el) => el.trim() !== ""
  );

  const passwordsMatch = data.newpassword === data.confirmpassword;

  useEffect(() => {
    if (!location?.state?.data?.success || !location?.state?.email) {
      navigate("/", { replace: true });
      return;
    }

    setData((prev) => ({
      ...prev,
      email: location.state.email,
    }));
  }, [location.state, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validValue || loading) return;

    if (!passwordsMatch) {
      toast.error(t("resetPassword.passwordMismatch"));
      return;
    }

    setLoading(true);

    try {
      const response = await Axios({
        ...SummaryApi.resetPassword,
        data,
      });

      if (response.data.error) {
        toast.error(t("resetPassword.changeError"));
        return;
      }

      if (response.data.success) {
        toast.success(t("resetPassword.changeSuccess"));

        setData({
          email: "",
          newpassword: "",
          confirmpassword: "",
        });

        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error("Reset password error:", error);
      toast.error(t("resetPassword.changeFailed"));
    } finally {
      setLoading(false);
    }
  };

  const passwordFieldClass = `
    w-full bg-transparent outline-none text-gray-800
    dark:text-white placeholder:text-gray-400
    dark:placeholder:text-neutral-500 text-sm
  `;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-neutral-950 transition-colors duration-300"
      data-aos="fade-up"
      data-aos-duration="500"
      data-aos-delay="100"
    >
      <div className="w-full max-w-md mx-auto">

        {/* Main Card */}
        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xl shadow-gray-200/60 dark:shadow-black/20 rounded-2xl p-6 sm:p-9 transition-colors duration-300">

          {/* Back Button */}
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-green-700 dark:hover:text-blue-500 transition-colors mb-7"
          >
            {isArabic ? (
              <IoArrowBackOutline size={18} className="rotate-180" />
            ) : (
              <IoArrowBackOutline size={18} />
            )}
            {t("resetPassword.backToLogin")}
          </Link>

          {/* Icon */}
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-green-50 dark:bg-blue-500/10 text-green-700 dark:text-blue-500">
              <MdLockReset size={36} />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-3">
              {t("resetPassword.title")}
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400 leading-6">
              {t("resetPassword.description")}
            </p>

            {data.email && (
              <p
                dir="ltr"
                className="text-sm font-semibold text-green-700 dark:text-blue-500 mt-3 break-all"
              >
                {data.email}
              </p>
            )}
          </div>

          {/* Form */}
          <form className="grid gap-5 w-full" onSubmit={handleSubmit}>

            {/* New Password */}
            <div className="grid gap-2">
              <label
                htmlFor="newpassword"
                className="text-sm font-semibold text-gray-700 dark:text-gray-300"
              >
                {t("resetPassword.newPassword")}
              </label>

              <div className="flex items-center gap-3 px-4 py-3.5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-blue-700 rounded-xl transition-all duration-200 dark:focus-within:border-blue-600 focus-within:border-green-600 focus-within:ring-4 dark:focus-within:ring-blue-500/10 focus-within:ring-green-500/10">
                <MdLockReset
                  size={20}
                  className="text-gray-400 dark:text-neutral-500 shrink-0"
                />

                <input
                  type={showpassword ? "text" : "password"}
                  id="newpassword"
                  name="newpassword"
                  autoComplete="new-password"
                  dir="auto"
                  className={passwordFieldClass}
                  value={data.newpassword}
                  onChange={handleChange}
                  placeholder={t("resetPassword.newPasswordPlaceholder")}
                  required
                />

                <button
                  type="button"
                  onClick={() => setshowpassword((prev) => !prev)}
                  className="text-gray-400 hover:text-green-700 dark:hover:text-green-500 transition-colors cursor-pointer"
                  aria-label={
                    showpassword
                      ? t("resetPassword.hidePassword")
                      : t("resetPassword.showPassword")
                  }
                >
                  {showpassword ? (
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
                htmlFor="confirmpassword"
                className="text-sm font-semibold text-gray-700 dark:text-gray-300"
              >
                {t("resetPassword.confirmPassword")}
              </label>

              <div className="flex items-center gap-3 px-4 py-3.5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl transition-all duration-200 dark:focus-within:border-blue-600 focus-within:border-green-600 focus-within:ring-4 dark:focus-within:ring-blue-500/10 focus-within:ring-green-500/10">
                <MdLockReset
                  size={20}
                  className="text-gray-400 dark:text-neutral-500 shrink-0"
                />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmpassword"
                  name="confirmpassword"
                  autoComplete="new-password"
                  dir="auto"
                  className={passwordFieldClass}
                  value={data.confirmpassword}
                  onChange={handleChange}
                  placeholder={t("resetPassword.confirmPasswordPlaceholder")}
                  required
                />

                <button
                  type="button"
                  onClick={() => setshowConfirmPassword((prev) => !prev)}
                  className="text-gray-400 hover:text-green-700 dark:hover:text-green-500 transition-colors cursor-pointer"
                  aria-label={
                    showConfirmPassword
                      ? t("resetPassword.hidePassword")
                      : t("resetPassword.showPassword")
                  }
                >
                  {showConfirmPassword ? (
                    <IoEye size={20} />
                  ) : (
                    <IoEyeOffSharp size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Password Match */}
            {data.confirmpassword && (
              <p
                className={`text-xs font-medium ${passwordsMatch
                    ? "text-green-600 dark:text-blue-500"
                    : "text-red-500"
                  }`}
              >
                {passwordsMatch
                  ? t("resetPassword.passwordsMatch")
                  : t("resetPassword.passwordsNotMatch")}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!validValue || !passwordsMatch || loading}
              className={`w-full py-3.5 rounded-xl font-bold text-white tracking-wide transition-all duration-300 mt-2 ${validValue && passwordsMatch && !loading
                  ? "bg-green-700 dark:bg-blue-700 dark:hover:bg-blue-800 hover:bg-green-800 active:scale-[0.98] shadow-lg dark:shadow-blue-700/20 shadow-green-700/20 cursor-pointer"
                  : "bg-gray-300 dark:bg-neutral-700 cursor-not-allowed text-gray-500 dark:text-gray-400"
                }`}
            >
              {loading
                ? t("resetPassword.changing")
                : t("resetPassword.changePassword")}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-7 pt-6 border-t border-gray-100 dark:border-neutral-800 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t("resetPassword.haveAccount")}{" "}
              <Link
                to="/login"
                className="font-bold text-green-700 dark:text-blue-500 hover:text-green-800 dark:hover:text-blue-400 transition-colors"
              >
                {t("resetPassword.login")}
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 dark:text-neutral-600 mt-6">
          {t("resetPassword.securityMessage")}
        </p>
      </div>
    </section>
  );
};

export default ResetPassword;
