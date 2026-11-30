
import React, { useState } from "react";
import Axios from "../utils/Axios";
import { useForm } from "react-hook-form";
import { IoClose } from "react-icons/io5";
import {
  FiMapPin,
  FiHome,
  FiMap,
  FiGlobe,
  FiPhone,
  FiHash,
} from "react-icons/fi";
import { FaSpinner } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import SummaryApi from "./Common/SummerCommon";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToatsError";
import { useGlobalContext } from "../provider/GlobalProvider";

const AddAddress = ({ close }) => {
  const { register, handleSubmit, reset } = useForm();
  const { fetchAddress } = useGlobalContext();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.createAddress,
        data: {
          address_line: data.addressLine,
          city: data.city,
          state: data.state,
          pincode: data.pincode,
          country: data.country,
          mobile: Number(data.mobile),
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        toast.success(t("addAddress.addSuccess"));

        await fetchAddress();
        reset();

        if (close) close();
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
        fixed inset-0 z-[120]
        flex items-center justify-center
        overflow-y-auto
        bg-black/60
        p-3 backdrop-blur-sm
        sm:p-5
      "
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading && close) {
          close();
        }
      }}
    >
      <div
        className="
          relative
          max-h-[92vh] w-full max-w-xl
          overflow-y-auto
          rounded-2xl
          border border-gray-200
          bg-white
          p-5 shadow-2xl
          dark:border-gray-700
          dark:bg-neutral-900
          dark:text-white
          sm:p-7
        "
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FiMapPin size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-800 dark:text-white sm:text-xl">
                {t("addAddress.title")}
              </h2>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t("addAddress.description")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            disabled={loading}
            aria-label={t("common.cancel")}
            className="
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-full
              bg-gray-100 text-gray-600
              transition
              hover:bg-red-50 hover:text-red-500
              disabled:cursor-not-allowed disabled:opacity-50
              dark:bg-neutral-800 dark:text-gray-300
              dark:hover:bg-red-500/10 dark:hover:text-red-400
            "
          >
            <IoClose size={22} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <InputField
            label={t("addAddress.addressLine")}
            id="addressLine"
            placeholder={t("addAddress.addressLinePlaceholder")}
            icon={<FiHome />}
            register={register}
            t={t}
            isArabic={isArabic}
          />

          <InputField
            label={t("addAddress.city")}
            id="city"
            placeholder={t("addAddress.cityPlaceholder")}
            icon={<FiMap />}
            register={register}
            t={t}
            isArabic={isArabic}
          />

          <InputField
            label={t("addAddress.state")}
            id="state"
            placeholder={t("addAddress.statePlaceholder")}
            icon={<FiMapPin />}
            register={register}
            t={t}
            isArabic={isArabic}
          />

          <InputField
            label={t("addAddress.pincode")}
            id="pincode"
            placeholder={t("addAddress.pincodePlaceholder")}
            icon={<FiHash />}
            register={register}
            t={t}
            isArabic={isArabic}
            inputDir="ltr"
          />

          <InputField
            label={t("addAddress.country")}
            id="country"
            placeholder={t("addAddress.countryPlaceholder")}
            icon={<FiGlobe />}
            register={register}
            t={t}
            isArabic={isArabic}
          />

          <InputField
            label={t("addAddress.mobile")}
            id="mobile"
            placeholder={t("addAddress.mobilePlaceholder")}
            type="tel"
            icon={<FiPhone />}
            register={register}
            t={t}
            isArabic={isArabic}
            inputDir="ltr"
          />

          {/* Actions */}
          <div className="mt-3 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:col-span-2 sm:flex-row dark:border-gray-700">
            <button
              type="button"
              onClick={close}
              disabled={loading}
              className="
                w-full rounded-xl
                border border-gray-200
                bg-white px-5 py-3
                font-semibold text-gray-600
                transition hover:bg-gray-100
                disabled:opacity-50
                dark:border-gray-700
                dark:bg-neutral-800
                dark:text-gray-300
                dark:hover:bg-neutral-700
              "
            >
              {t("common.cancel")}
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                flex w-full items-center justify-center gap-2
                rounded-xl
                bg-green-600 px-5 py-3
                font-semibold text-white
                shadow-md shadow-green-600/20
                transition hover:bg-green-700
                disabled:cursor-not-allowed disabled:opacity-60
                dark:bg-blue-700 dark:hover:bg-blue-800
              "
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  {t("addAddress.saving")}
                </>
              ) : (
                <>
                  <FiMapPin size={18} />
                  {t("addAddress.saveAddress")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const InputField = ({
  label,
  id,
  placeholder,
  type = "text",
  icon,
  register,
  t,
  isArabic,
  inputDir,
}) => (
  <div className="grid min-w-0 gap-2">
    <label
      htmlFor={id}
      className="text-sm font-semibold text-gray-700 dark:text-gray-200"
    >
      {label}
      <span className="ms-1 text-red-500">*</span>
    </label>

    <div className="relative">
      <span
        className={`
          pointer-events-none absolute top-1/2
          -translate-y-1/2 text-gray-400
          dark:text-gray-500
          ${isArabic ? "right-3" : "left-3"}
        `}
      >
        {icon}
      </span>

      <input
        type={type}
        id={id}
        dir={inputDir || "auto"}
        placeholder={placeholder}
        autoComplete="off"
        className={`
          w-full min-w-0
          rounded-xl
          border border-gray-200
          bg-gray-50
          py-3
          text-sm text-gray-800
          outline-none
          transition
          placeholder:text-gray-400
          focus:border-green-500
          focus:bg-white
          focus:ring-2 focus:ring-green-500/10
          dark:border-gray-700
          dark:bg-neutral-800
          dark:text-white
          dark:placeholder:text-gray-500
          dark:focus:border-blue-500
          dark:focus:bg-neutral-800
          dark:focus:ring-blue-500/10
          ${isArabic ? "pr-10 pl-3" : "pl-10 pr-3"}
          ${inputDir === "ltr" ? "text-left" : "text-start"}
        `}
        {...register(id, {
          required: t("addAddress.required", { field: label }),
        })}
      />
    </div>
  </div>
);

export default AddAddress;
