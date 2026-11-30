

import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  IoCloseSharp,
  IoWarningOutline,
} from "react-icons/io5";

import {
  FiTrash2,
  FiLoader,
} from "react-icons/fi";

const ConfirmBox = ({ cancel, confirm, close }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (loading) return;

    try {
      setLoading(true);
      await confirm();
      close?.();
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;
    close?.();
  };

  const handleCancel = () => {
    if (loading) return;

    if (cancel) {
      cancel();
    } else {
      close?.();
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 text-gray-800 dark:text-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-5 border-b border-gray-100 dark:border-neutral-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center">
              <IoWarningOutline
                size={24}
                className="text-red-500"
              />
            </div>

            <div className="min-w-0">
              <h2
                id="confirm-title"
                className="font-bold text-lg text-gray-800 dark:text-white"
              >
                {t("confirmBox.title")}
              </h2>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {t("confirmBox.subtitle")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label={t("confirmBox.close")}
            className="w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <IoCloseSharp size={23} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 shrink-0">
              <FiTrash2
                size={19}
                className="text-red-500"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                {t("confirmBox.message")}
              </p>

              <p className="text-xs leading-6 text-gray-500 dark:text-gray-400 mt-2">
                {t("confirmBox.description")}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 p-5 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 text-sm font-semibold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t("confirmBox.cancel")}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-sm hover:shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <FiLoader size={16} className="animate-spin" />
            ) : (
              <FiTrash2 size={16} />
            )}

            {loading
              ? t("confirmBox.deleting")
              : t("confirmBox.confirm")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ConfirmBox;
