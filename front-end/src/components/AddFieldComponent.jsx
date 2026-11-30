import React from "react";
import { useTranslation } from "react-i18next";
import { IoClose } from "react-icons/io5";
import { FiPlus, FiTag } from "react-icons/fi";

const AddFieldComponent = ({ close, value, onChange, submit }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value?.trim()) return;

    submit();
  };

  const hasValue = Boolean(value?.trim());

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={close}
    >
      <div
        data-aos="zoom-in"
        data-aos-duration="300"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FiTag size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-800 dark:text-white">
                {t("addField.title")}
              </h2>

              <p className="mt-0.5 text-xs text-gray-400">
                {t("addField.subtitle")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-gray-400 transition-all hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10"
            aria-label={t("addField.close")}
          >
            <IoClose size={23} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid gap-2">
            <label
              htmlFor="fieldName"
              className="text-sm font-semibold text-gray-700 dark:text-gray-200"
            >
              {t("addField.fieldName")}
            </label>

            <input
              type="text"
              id="fieldName"
              autoFocus
              value={value}
              onChange={onChange}
              placeholder={t("addField.placeholder")}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-500/10"
            />

            <p className="text-xs text-gray-400">
              {t("addField.hint")}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-4 sm:flex-row dark:border-neutral-800">
            <button
              type="button"
              onClick={close}
              className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition-all hover:bg-gray-50 dark:border-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-800"
            >
              {t("addField.cancel")}
            </button>

            <button
              type="submit"
              disabled={!hasValue}
              className={`flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all ${
                hasValue
                  ? "cursor-pointer bg-green-600 shadow-sm hover:bg-green-700 active:scale-95 dark:bg-blue-600 dark:hover:bg-blue-700"
                  : "cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-neutral-700"
              }`}
            >
              <FiPlus size={17} />
              {t("addField.submit")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddFieldComponent;

