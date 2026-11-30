
import React, { useEffect, useState } from "react";
import { IoEyeOffSharp, IoEye } from "react-icons/io5";
import {
  FiLogIn,
  FiMail,
  FiLock,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import { Link, useNavigate } from "react-router-dom";
import Aos from "aos";
import "aos/dist/aos.css";
import fetchUserDetails from "../utils/fetchUserDetails.js";
import { useDispatch } from "react-redux";
import { setUserDeatils } from "../store/UserSlice";

const Login = () => {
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
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validValue = Object.values(data).every((el) =>
    el.trim()
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validValue || loading) return;

    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.login,
        data: data,
      });

      if (response.data.success) {
        toast.success(
          response.data.message || t("login.loginSuccess")
        );

        localStorage.setItem(
          "accesstoken",
          response.data.data.accesstoken
        );

        localStorage.setItem(
          "refreshToken",
          response.data.data.refreshToken
        );

        const userDetails = await fetchUserDetails();

        dispatch(setUserDeatils(userDetails.data));

        setData({
          email: "",
          password: "",
        });

        navigate("/");
      } else if (response.data.error) {
        toast.error(
          response.data.message || t("login.loginFailed")
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          t("login.somethingWentWrong")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="flex min-h-[calc(100vh-80px)] w-full items-center justify-center bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:py-12"
      data-aos="zoom-in"
      data-aos-duration="600"
    >
      <div className="mx-auto w-full max-w-[460px]">

        {/* LOGIN CARD */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white px-5 py-7 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:px-8 sm:py-9">

          {/* DECORATIVE BACKGROUND */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

          {/* HEADING */}
          <div className="relative mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-cyan-500/10 dark:text-cyan-400">
              <FiLogIn size={28} />
            </div>

            <h1 className="text-2xl font-bold tracking-wide text-slate-900 dark:text-white sm:text-3xl">
              {t("login.title")}
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {t("login.description")}{" "}
              <span className="font-bold text-emerald-600 dark:text-cyan-400">
                NOURY
              </span>
            </p>

            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-emerald-600 dark:bg-blue-400" />
          </div>

          {/* FORM */}
          <form
            className="relative grid gap-5"
            onSubmit={handleSubmit}
          >
            {/* EMAIL */}
            <div className="grid gap-2">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t("login.email")}
              </label>

              <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition-all duration-200 focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-600/10 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-emerald-500 dark:focus-within:bg-slate-800">
                <FiMail
                  size={18}
                  className="shrink-0 text-slate-400"
                />

                <input
                  type="email"
                  id="email"
                  name="email"
                  autoFocus
                  autoComplete="email"
                  required
                  value={data.email}
                  onChange={handleChange}
                  placeholder={t("login.emailPlaceholder")}
                  className="h-full w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="grid gap-2">
              <label
                htmlFor="password"
                className="text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t("login.password")}
              </label>

              <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition-all duration-200 focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-600/10 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-emerald-500 dark:focus-within:bg-slate-800">
                <FiLock
                  size={18}
                  className="shrink-0 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  required
                  value={data.password}
                  onChange={handleChange}
                  placeholder={t("login.passwordPlaceholder")}
                  className="h-full w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  className="shrink-0 cursor-pointer text-slate-400 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
                  aria-label={
                    showPassword
                      ? t("login.hidePassword")
                      : t("login.showPassword")
                  }
                >
                  {showPassword ? (
                    <IoEye size={20} />
                  ) : (
                    <IoEyeOffSharp size={20} />
                  )}
                </button>
              </div>

              {/* FORGOT PASSWORD */}
              <Link
                to="/forgot-password"
                className="mt-1 w-fit text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-600 dark:text-cyan-400 dark:hover:text-cyan-600"
              >
                {t("login.forgotPassword")}
              </Link>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={!validValue || loading}
              className={`mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl font-bold tracking-wide text-white transition-all duration-300 ${
                validValue && !loading
                  ? "cursor-pointer bg-emerald-700 shadow-lg shadow-emerald-700/15 dark:shadow-cyan-700/15 hover:bg-emerald-600 active:scale-[0.98] dark:bg-blue-600 dark:hover:bg-blue-700"
                  : "cursor-not-allowed bg-slate-400 opacity-70 dark:bg-slate-700"
              }`}
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  {t("login.loggingIn")}
                </>
              ) : (
                <>
                  <FiLogIn size={18} />
                  {t("login.submit")}
                </>
              )}
            </button>
          </form>

          {/* REGISTER LINK */}
          <div className="relative mt-7 border-t border-slate-100 pt-6 text-center dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t("login.noAccount")}{" "}
              <Link
                to="/register"
                className="font-bold text-emerald-700 transition-colors hover:text-emerald-600 dark:text-blue-400 dark:hover:text-blue-500"
              >
                {t("login.createAccount")}
              </Link>
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <p className="mt-5 text-center text-xs text-slate-400 dark:text-slate-500">
          {t("login.footer")}
        </p>
      </div>
    </section>
  );
};

export default Login;

