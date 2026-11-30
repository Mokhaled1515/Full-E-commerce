

// import React, { useEffect } from "react";
// import toast from "react-hot-toast";
// import { Link, useLocation } from "react-router-dom";
// import { FiCheck } from "react-icons/fi";
// import { FaArrowRight } from "react-icons/fa";

// const Success = () => {
//   const location = useLocation();

//   const message = Boolean(location?.state?.text)
//     ? location.state.text
//     : "Payment";

//   useEffect(() => {
//     toast.success(`${message} Successfully!`);
//   }, []);

//   return (
//     <section className="
//       min-h-[70vh]
//       w-full
//       flex items-center justify-center
//       px-4 py-10
//       bg-gray-50
//       dark:bg-gray-950
//     ">
//       <div className="
//         relative
//         w-full max-w-md
//         overflow-hidden
//         rounded-3xl
//         border border-green-100
//         bg-white
//         px-6 py-10
//         text-center
//         shadow-xl shadow-green-900/5
//         dark:border-gray-800
//         dark:bg-neutral-900
//         sm:px-10
//       ">
//         {/* Decorative Background */}
//         <div className="
//           absolute -right-16 -top-16
//           h-40 w-40
//           rounded-full
//           bg-green-100/70
//           blur-2xl
//           dark:bg-green-500/10
//         " />

//         <div className="
//           relative mx-auto mb-6
//           flex h-24 w-24
//           items-center justify-center
//           rounded-full
//           bg-green-100
//           text-green-600
//           ring-8 ring-green-50
//           dark:bg-green-500/10
//           dark:text-green-400
//           dark:ring-green-500/5
//         ">
//           <FiCheck size={48} strokeWidth={3} />
//         </div>

//         <div className="relative">
//           <span className="
//             inline-block rounded-full
//             bg-green-50 px-3 py-1
//             text-xs font-semibold
//             text-green-700
//             dark:bg-green-500/10
//             dark:text-green-400
//           ">
//             SUCCESS
//           </span>

//           <h1 className="
//             mt-4 text-2xl font-bold
//             text-gray-800
//             dark:text-white
//             sm:text-3xl
//           ">
//             {message} Successfully!
//           </h1>

//           <p className="
//             mt-3 text-sm leading-6
//             text-gray-500
//             dark:text-gray-400
//           ">
//             Thank you for shopping with NOURY.
//             Your request has been completed successfully.
//           </p>

//           <div className="
//             my-7 h-px w-full
//             bg-gray-100
//             dark:bg-gray-800
//           " />

//           <Link
//             to="/"
//             className="
//               flex w-full items-center
//               justify-center gap-2
//               rounded-xl
//               bg-green-600 px-5 py-3.5
//               font-semibold text-white
//               shadow-lg shadow-green-600/20
//               transition-all duration-300
//               hover:-translate-y-0.5
//               hover:bg-green-700
//               dark:bg-blue-700
//               dark:shadow-blue-900/20
//               dark:hover:bg-blue-800
//             "
//           >
//             Continue Shopping
//             <FaArrowRight size={14} />
//           </Link>

//           <p className="
//             mt-5 text-xs
//             text-gray-400
//             dark:text-gray-500
//           ">
//             We appreciate your trust in NOURY.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Success;










import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { Link, useLocation } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Success = () => {
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  const message = location?.state?.text || "Payment";

  const translatedMessage =
    message.toLowerCase() === "order"
      ? t("success.order")
      : message.toLowerCase() === "payment"
        ? t("success.payment")
        : message;

  useEffect(() => {
    toast.success(
      t("success.toast", { message: translatedMessage })
    );
  }, [translatedMessage, t]);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="
        flex min-h-[70vh] w-full
        items-center justify-center
        bg-gray-50 px-4 py-10
        dark:bg-gray-950
      "
    >
      <div
        className="
          relative w-full max-w-md
          overflow-hidden
          rounded-3xl
          border border-green-100
          bg-white px-6 py-10
          text-center
          shadow-xl shadow-green-900/5
          dark:border-gray-800
          dark:bg-neutral-900
          sm:px-10
        "
      >
        {/* Decorative Background */}
        <div
          className={`
            absolute -top-16
            h-40 w-40
            rounded-full
            bg-green-100/70
            blur-2xl
            dark:bg-green-500/10
            ${isArabic ? "-left-16" : "-right-16"}
          `}
        />

        {/* Success Icon */}
        <div
          className="
            relative mx-auto mb-6
            flex h-24 w-24
            items-center justify-center
            rounded-full
            bg-green-100
            text-green-600
            ring-8 ring-green-50
            dark:bg-green-500/10
            dark:text-green-400
            dark:ring-green-500/5
          "
        >
          <FiCheck size={48} strokeWidth={3} />
        </div>

        <div className="relative">
          <span
            className="
              inline-block rounded-full
              bg-green-50 px-3 py-1
              text-xs font-semibold
              text-green-700
              dark:bg-green-500/10
              dark:text-green-400
            "
          >
            {t("success.badge")}
          </span>

          <h1
            className="
              mt-4 text-2xl font-bold
              text-gray-800
              dark:text-white
              sm:text-3xl
            "
          >
            {t("success.title", { message: translatedMessage })}
          </h1>

          <p
            className="
              mt-3 text-sm leading-7
              text-gray-500
              dark:text-gray-400
            "
          >
            {t("success.description")}
          </p>

          <div
            className="
              my-7 h-px w-full
              bg-gray-100
              dark:bg-gray-800
            "
          />

          <Link
            to="/"
            className="
              flex w-full items-center
              justify-center gap-2
              rounded-xl
              bg-green-600 px-5 py-3.5
              font-semibold text-white
              shadow-lg shadow-green-600/20
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-green-700
              dark:bg-blue-700
              dark:shadow-blue-900/20
              dark:hover:bg-blue-800
            "
          >
            {t("success.continueShopping")}

            {isArabic ? (
              <FaArrowLeft size={14} />
            ) : (
              <FaArrowRight size={14} />
            )}
          </Link>

          <p
            className="
              mt-5 text-xs
              text-gray-400
              dark:text-gray-500
            "
          >
            {t("success.thankYou")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Success;
