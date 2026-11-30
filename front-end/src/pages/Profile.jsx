

// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { FaRegUserCircle } from "react-icons/fa";
// import {
//   FiUser,
//   FiMail,
//   FiPhone,
//   FiCamera,
//   FiSave,
// } from "react-icons/fi";
// import UserProfileAvatarEdit from "../components/UserProfileAvatarEdit";
// import Axios from "../utils/Axios";
// import AxiosToastError from "../utils/AxiosToatsError";
// import toast from "react-hot-toast";
// import { setUserDeatils } from "../store/UserSlice";
// import fetchUserDetails from "../utils/fetchUserDetails";

// const Profile = () => {
//   const user = useSelector((state) => state.user);
//   const dispatch = useDispatch();

//   const [openProfileAvatarEdit, setOpenProfileAvatarEdit] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const [userData, setUserData] = useState({
//     name: user.name || "",
//     email: user.email || "",
//     mobile: user.mobile || "",
//   });

//   useEffect(() => {
//     setUserData({
//       name: user.name || "",
//       email: user.email || "",
//       mobile: user.mobile || "",
//     });
//   }, [user]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       const response = await Axios.put(
//         "/api/user/update-user",
//         userData
//       );

//       const { data: responseData } = response;

//       if (responseData.success) {
//         toast.success(responseData.message);

//         const updatedUser = await fetchUserDetails();
//         dispatch(setUserDeatils(updatedUser.data));
//       }
//     } catch (error) {
//       AxiosToastError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handelOnChange = (e) => {
//     const { name, value } = e.target;

//     setUserData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const inputClass =
//     "w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl px-4 py-3 pl-11 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/10";

//   const labelClass =
//     "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2";

//   return (
//     <section className="w-full min-h-full p-3 sm:p-5 lg:p-6">

//       {/* Page Header */}
//       <div className="mb-6">
//         <div className="flex items-center gap-2 mb-1">
//           <FiUser className="text-green-600 text-xl" />
//           <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
//             My Profile
//           </h1>
//         </div>

//         <p className="text-sm text-gray-500 dark:text-gray-400">
//           Manage your personal information and account details
//         </p>
//       </div>

//       {/* Profile Card */}
//       <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-700 rounded-2xl shadow-sm overflow-hidden">

//         {/* Profile Banner */}
//         <div className="h-28 sm:h-36 bg-gradient-to-r from-green-600 to-green-500 dark:from-blue-400 dark:to-blue-600 relative">
//           <div className="absolute inset-2 opacity-10">
//             <div className="w-40 h-40 rounded-full border-[20px] border-white absolute -top-16 -right-5" />
//             <div className="w-32 h-32 rounded-full border-[15px] border-white absolute -bottom-16 left-10" />
//           </div>
//         </div>

//         {/* Avatar */}
//         <div className="px-5 sm:px-8">
//           <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-14 sm:-mt-16 relative gap-4">

//             <div className="flex flex-col items-start">
//               <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white dark:bg-neutral-800 border-4 border-white dark:border-neutral-900 shadow-md overflow-hidden flex items-center justify-center">
//                 {user.avatar ? (
//                   <img
//                     src={user.avatar}
//                     alt={user.name || "User"}
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <FaRegUserCircle
//                     size={85}
//                     className="text-gray-400 dark:text-gray-500"
//                   />
//                 )}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setOpenProfileAvatarEdit(true)}
//                 className="flex items-center dark:text-blue-600 gap-2 mt-3 px-4 py-2 rounded-lg border border-green-200 dark:border-blue-800 cursor-pointer text-green-700  hover:bg-green-50 dark:hover:bg-blue-900/20 text-sm font-semibold transition-all duration-200"
//               >
//                 <FiCamera size={16} />
//                 Change Photo
//               </button>
//             </div>

//             <div className="pb-1 sm:text-right">
//               <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
//                 {user.name || "User"}
//               </h2>

//               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                 {user.email || user.mobile || "Account Information"}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Avatar Edit Modal */}
//         {openProfileAvatarEdit && (
//           <UserProfileAvatarEdit
//             close={() => setOpenProfileAvatarEdit(false)}
//           />
//         )}

//         {/* Form */}
//         <div className="p-5 sm:p-8 pt-7">
//           <div className="mb-6">
//             <h3 className="text-base font-bold text-gray-800 dark:text-white">
//               Personal Information
//             </h3>

//             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//               Update your account information below
//             </p>
//           </div>

//           <form
//             className="grid grid-cols-1 sm:grid-cols-2 gap-5"
//             onSubmit={handleSubmit}
//           >

//             {/* Name */}
//             <div className="sm:col-span-2">
//               <label htmlFor="name" className={labelClass}>
//                 Full Name
//               </label>

//               <div className="relative">
//                 <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

//                 <input
//                   type="text"
//                   id="name"
//                   name="name"
//                   placeholder="Enter Your Name"
//                   className={inputClass}
//                   value={userData.name}
//                   onChange={handelOnChange}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div>
//               <label htmlFor="email" className={labelClass}>
//                 Email Address
//               </label>

//               <div className="relative">
//                 <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   placeholder="Enter Your Email"
//                   className={inputClass}
//                   value={userData.email}
//                   onChange={handelOnChange}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Mobile */}
//             <div>
//               <label htmlFor="mobile" className={labelClass}>
//                 Mobile Number
//               </label>

//               <div className="relative">
//                 <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

//                 <input
//                   type="text"
//                   id="mobile"
//                   name="mobile"
//                   placeholder="Enter Your Mobile"
//                   className={inputClass}
//                   value={userData.mobile}
//                   onChange={handelOnChange}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Submit */}
//             <div className="sm:col-span-2 flex justify-end pt-3 border-t border-gray-100 dark:border-neutral-800">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex items-center cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700 justify-center gap-2 min-w-36 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200"
//               >

//                 <FiSave size={17} />
//                 {loading ? "Saving..." : "Save Changes"}
//               </button>
//             </div>

//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Profile;







import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { FaRegUserCircle } from "react-icons/fa";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiCamera,
  FiSave,
} from "react-icons/fi";

import UserProfileAvatarEdit from "../components/UserProfileAvatarEdit";
import Axios from "../utils/Axios";
import AxiosToastError from "../utils/AxiosToatsError";
import toast from "react-hot-toast";
import { setUserDeatils } from "../store/UserSlice";
import fetchUserDetails from "../utils/fetchUserDetails";

const Profile = () => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [openProfileAvatarEdit, setOpenProfileAvatarEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const [userData, setUserData] = useState({
    name: user.name || "",
    email: user.email || "",
    mobile: user.mobile || "",
  });

  useEffect(() => {
    setUserData({
      name: user.name || "",
      email: user.email || "",
      mobile: user.mobile || "",
    });
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await Axios.put(
        "/api/user/update-user",
        userData
      );

      const { data: responseData } = response;

      if (responseData.success || responseData.succuss) {
        toast.success(t("profile.updateSuccess"));

        const updatedUser = await fetchUserDetails();
        dispatch(setUserDeatils(updatedUser.data));
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  const handelOnChange = (e) => {
    const { name, value } = e.target;

    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const inputClass = `
    w-full bg-gray-50 dark:bg-neutral-800
    border border-gray-200 dark:border-neutral-700
    rounded-xl px-4 py-3
    ${isArabic ? "pr-11 pl-4" : "pl-11 pr-4"}
    text-sm text-gray-800 dark:text-white
    placeholder:text-gray-400 outline-none
    transition-all duration-200
    focus:border-green-500 focus:ring-2 focus:ring-green-500/10
  `;

  const labelClass =
    "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2";

  const iconPosition = isArabic
    ? "right-4"
    : "left-4";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full min-h-full p-3 sm:p-5 lg:p-6"
    >
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <FiUser className="text-green-600 text-xl" />

          <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
            {t("profile.title")}
          </h1>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          {t("profile.description")}
        </p>
      </div>

      {/* Profile Card */}
      <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-700 rounded-2xl shadow-sm overflow-hidden">

        {/* Profile Banner */}
        <div className="h-28 sm:h-36 bg-gradient-to-r from-green-600 to-green-500 dark:from-blue-400 dark:to-blue-600 relative">
          <div className="absolute inset-2 opacity-10">
            <div className="w-40 h-40 rounded-full border-[20px] border-white absolute -top-16 -right-5" />
            <div className="w-32 h-32 rounded-full border-[15px] border-white absolute -bottom-16 left-10" />
          </div>
        </div>

        {/* Avatar */}
        <div className="px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-14 sm:-mt-16 relative gap-4">

            <div className="flex flex-col items-start">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white dark:bg-neutral-800 border-4 border-white dark:border-neutral-900 shadow-md overflow-hidden flex items-center justify-center">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || t("profile.user")}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaRegUserCircle
                    size={85}
                    className="text-gray-400 dark:text-gray-500"
                  />
                )}
              </div>

              <button
                type="button"
                onClick={() => setOpenProfileAvatarEdit(true)}
                className="flex items-center dark:text-blue-600 gap-2 mt-3 px-4 py-2 rounded-lg border border-green-200 dark:border-blue-800 cursor-pointer text-green-700 hover:bg-green-50 dark:hover:bg-blue-900/20 text-sm font-semibold transition-all duration-200"
              >
                <FiCamera size={16} />
                {t("profile.changePhoto")}
              </button>
            </div>

            <div className={`pb-1 ${isArabic ? "sm:text-right" : "sm:text-left"}`}>
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
                {user.name || t("profile.user")}
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {user.email || user.mobile || t("profile.accountInformation")}
              </p>
            </div>
          </div>
        </div>

        {/* Avatar Edit Modal */}
        {openProfileAvatarEdit && (
          <UserProfileAvatarEdit
            close={() => setOpenProfileAvatarEdit(false)}
          />
        )}

        {/* Form */}
        <div className="p-5 sm:p-8 pt-7">
          <div className="mb-6">
            <h3 className="text-base font-bold text-gray-800 dark:text-white">
              {t("profile.personalInformation")}
            </h3>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t("profile.updateInformation")}
            </p>
          </div>

          <form
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            onSubmit={handleSubmit}
          >
            {/* Name */}
            <div className="sm:col-span-2">
              <label htmlFor="name" className={labelClass}>
                {t("profile.fullName")}
              </label>

              <div className="relative">
                <FiUser
                  className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-gray-400`}
                />

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder={t("profile.enterName")}
                  className={inputClass}
                  dir={isArabic ? "rtl" : "ltr"}
                  value={userData.name}
                  onChange={handelOnChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                {t("profile.emailAddress")}
              </label>

              <div className="relative">
                <FiMail
                  className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-gray-400`}
                />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder={t("profile.enterEmail")}
                  className={inputClass}
                  dir="ltr"
                  value={userData.email}
                  onChange={handelOnChange}
                  required
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label htmlFor="mobile" className={labelClass}>
                {t("profile.mobileNumber")}
              </label>

              <div className="relative">
                <FiPhone
                  className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-gray-400`}
                />

                <input
                  type="text"
                  id="mobile"
                  name="mobile"
                  placeholder={t("profile.enterMobile")}
                  className={inputClass}
                  dir="ltr"
                  value={userData.mobile}
                  onChange={handelOnChange}
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <div className="sm:col-span-2 flex justify-end pt-3 border-t border-gray-100 dark:border-neutral-800">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700 justify-center gap-2 min-w-36 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200"
              >
                <FiSave size={17} />

                {loading
                  ? t("profile.saving")
                  : t("profile.saveChanges")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Profile;
