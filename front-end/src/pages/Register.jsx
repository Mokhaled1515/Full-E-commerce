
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
          <div className="pointer-events-none absolute -end-24 -top-24 h-48 w-48 rounded-full bg-green-500/10 blur-3xl dark:bg-blue-500/10" />
          <div className="pointer-events-none absolute -bottom-24 -start-24 h-48 w-48 rounded-full bg-green-500/10 blur-3xl dark:bg-blue-500/10" />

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

          <form
            className="relative grid gap-5"
            onSubmit={handleSubmit}
          >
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
