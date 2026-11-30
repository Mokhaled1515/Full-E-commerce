

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { DisplayPriceInRupees } from "../utils/DisplayPriceInRupees";
import { useGlobalContext } from "../provider/GlobalProvider";
import AddAdress from "../components/AddAdress";
import { useSelector } from "react-redux";
import AxiosToastError from "../utils/AxiosToatsError";
import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";

import {
  FiMapPin,
  FiPlus,
  FiCreditCard,
  FiTruck,
  FiShoppingBag,
  FiCheckCircle,
  FiPackage,
} from "react-icons/fi";

const CheakoutPage = () => {
  const {
    notDiscountTotalPrice,
    totalPrice,
    totalQty,
    fetchCartItem,
    fetchOrder,
  } = useGlobalContext();

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const [openAddress, setOpenAddress] = useState(false);
  const [selectAddress, setSelectAddress] = useState(0);
  const [loading, setLoading] = useState(false);

  const addressList = useSelector(
    (state) => state.addresses.addressList
  );

  const cartItemsList = useSelector(
    (state) => state.cartItem.cart
  );

  const navigate = useNavigate();

  const validAddresses = Array.isArray(addressList)
    ? addressList.filter((address) => address?.state)
    : [];

  const selectedAddress = validAddresses[selectAddress];

  // ================= VALIDATE CHECKOUT =================
  const validateCheckout = () => {
    if (!cartItemsList?.length) {
      toast.error(t("checkout.cartEmpty"));
      navigate("/");
      return false;
    }

    if (!selectedAddress?._id) {
      toast.error(t("checkout.selectAddressError"));
      return false;
    }

    return true;
  };

  // ================= CASH ON DELIVERY =================
  const handleCashOnDeliverry = async () => {
    if (loading || !validateCheckout()) return;

    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.CashOnDeliveryOrder,
        data: {
          list_items: cartItemsList,
          addressId: selectedAddress._id,
          subTotalAmt: totalPrice,
          totalAmt: totalPrice,
        },
      });

      const responseData = response?.data;

      if (responseData?.success) {
        toast.success(
          responseData.message || t("checkout.orderSuccess")
        );

        if (fetchCartItem) {
          await fetchCartItem();
        }

        if (fetchOrder) {
          await fetchOrder();
        }

        navigate("/success", {
          state: {
            text: "Order",
          },
        });
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  // ================= ONLINE PAYMENT =================
  const handleOnlinePayment = async () => {
    if (loading || !validateCheckout()) return;

    const toastId = toast.loading(t("checkout.preparingPayment"));

    try {
      setLoading(true);

      const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;

      if (!stripePublicKey) {
        throw new Error(t("checkout.stripeKeyMissing"));
      }

      const stripePromise = await loadStripe(stripePublicKey);

      if (!stripePromise) {
        throw new Error(t("checkout.stripeInitError"));
      }

      const response = await Axios({
        ...SummaryApi.payment_url,
        data: {
          list_items: cartItemsList,
          addressId: selectedAddress._id,
          subTotalAmt: totalPrice,
          totalAmt: totalPrice,
        },
      });

      const responseData = response?.data;

      if (!responseData?.id) {
        throw new Error(t("checkout.paymentSessionError"));
      }

      const result = await stripePromise.redirectToCheckout({
        sessionId: responseData.id,
      });

      if (result?.error) {
        throw result.error;
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      toast.dismiss(toastId);
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen w-full overflow-x-hidden bg-gray-50 py-6 dark:bg-gray-950 sm:py-8"
    >
      <div className="container mx-auto w-full max-w-7xl px-3 sm:px-5">

        {/* ================= PAGE HEADER ================= */}
        <div className="mb-7">
          <div className="flex items-center gap-3">
            <span className="h-9 w-1.5 rounded-full bg-green-600 dark:bg-blue-500" />

            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                {t("checkout.title")}
              </h1>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                {t("checkout.description")}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-7">

          {/* ================= ADDRESS SECTION ================= */}
          <div className="min-w-0">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FiMapPin
                  size={19}
                  className="text-green-600 dark:text-blue-400"
                />

                <h2 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">
                  {t("checkout.deliveryAddress")}
                </h2>
              </div>

              <span className="text-xs text-gray-400">
                {validAddresses.length} {t("checkout.saved")}
              </span>
            </div>

            {/* Address List */}
            <div className="grid gap-3">
              {validAddresses.map((address, index) => {
                const isSelected = selectAddress === index;

                return (
                  <label
                    key={address._id || index}
                    htmlFor={`address-${index}`}
                    className={`
                      group block cursor-pointer rounded-xl border
                      bg-white p-4 transition-all duration-200
                      dark:bg-neutral-900
                      ${
                        isSelected
                          ? "border-green-500 bg-green-50/50 shadow-sm dark:border-blue-500 dark:bg-blue-500/5"
                          : "border-gray-200 hover:border-green-300 dark:border-gray-800 dark:hover:border-blue-500/50"
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <div className="pt-0.5">
                        <input
                          type="radio"
                          id={`address-${index}`}
                          name="address"
                          value={index}
                          checked={isSelected}
                          onChange={() => setSelectAddress(index)}
                          className="h-4 w-4 cursor-pointer accent-green-600"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span
                            className={`
                              text-sm font-bold
                              ${
                                isSelected
                                  ? "text-green-700 dark:text-blue-400"
                                  : "text-gray-800 dark:text-white"
                              }
                            `}
                          >
                            {t("checkout.addressNumber", {
                              number: index + 1,
                            })}
                          </span>

                          {isSelected && (
                            <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-green-600 dark:text-blue-400">
                              <FiCheckCircle size={13} />
                              {t("checkout.selected")}
                            </span>
                          )}
                        </div>

                        <div className="grid gap-1 text-xs leading-5 text-gray-600 dark:text-gray-300 sm:text-sm">
                          <p className="break-words">
                            {address.address_line}
                          </p>

                          <p dir="auto">
                            {address.city}, {address.state}
                          </p>

                          <p dir="auto">
                            {address.country} - {address.pincode}
                          </p>

                          <p className="mt-1 font-medium text-gray-800 dark:text-gray-200">
                            {t("checkout.phone")}:{" "}
                            <span dir="ltr">{address.mobile}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Add Address */}
            <button
              type="button"
              onClick={() => setOpenAddress(true)}
              className="
                mt-3 flex min-h-[60px] w-full
                items-center justify-center gap-2
                rounded-xl border-2 border-dashed
                border-gray-300 bg-white
                text-sm font-semibold text-green-700
                transition-all duration-200
                hover:border-green-500 hover:bg-green-50
                dark:border-gray-700 dark:bg-neutral-900
                dark:text-blue-400 dark:hover:border-blue-500
                dark:hover:bg-blue-500/5
              "
            >
              <FiPlus size={19} />
              {t("checkout.addAddress")}
            </button>
          </div>

          {/* ================= ORDER SUMMARY ================= */}
          <aside className="min-w-0 lg:sticky lg:top-24">
            <div
              className="
                overflow-hidden rounded-2xl
                border border-gray-200 bg-white shadow-sm
                dark:border-gray-800 dark:bg-neutral-900
              "
            >
              {/* Summary Header */}
              <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4 dark:border-gray-800 sm:px-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700 dark:bg-blue-500/10 dark:text-blue-400">
                  <FiShoppingBag size={19} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900 dark:text-white">
                    {t("checkout.orderSummary")}
                  </h2>

                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t("checkout.reviewOrder")}
                  </p>
                </div>
              </div>

              {/* Summary Content */}
              <div className="p-4 sm:p-5">
                {/* Items */}
                <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-3 dark:bg-neutral-800">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <FiPackage size={17} />
                    {t("checkout.itemsInCart")}
                  </div>

                  <span className="font-bold text-gray-900 dark:text-white">
                    {totalQty}
                  </span>
                </div>

                <h3 className="mb-4 text-sm font-bold text-gray-900 dark:text-white">
                  {t("checkout.billDetails")}
                </h3>

                <div className="grid gap-3 text-sm">
                  {/* Items Total */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500 dark:text-gray-400">
                      {t("checkout.itemsTotal")}
                    </span>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {notDiscountTotalPrice > totalPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          {DisplayPriceInRupees(notDiscountTotalPrice)}
                        </span>
                      )}

                      <span className="font-semibold text-gray-800 dark:text-white">
                        {DisplayPriceInRupees(totalPrice)}
                      </span>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500 dark:text-gray-400">
                      {t("checkout.quantityTotal")}
                    </span>

                    <span className="font-medium text-gray-800 dark:text-white">
                      {totalQty} {t("checkout.items")}
                    </span>
                  </div>

                  {/* Delivery */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500 dark:text-gray-400">
                      {t("checkout.deliveryCharge")}
                    </span>

                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {t("checkout.free")}
                    </span>
                  </div>
                </div>

                <div className="my-4 border-t border-dashed border-gray-200 dark:border-gray-700" />

                {/* Grand Total */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold text-gray-900 dark:text-white">
                    {t("checkout.grandTotal")}
                  </span>

                  <span className="text-xl font-extrabold text-green-700 dark:text-blue-400">
                    {DisplayPriceInRupees(totalPrice)}
                  </span>
                </div>

                {/* Payment Buttons */}
                <div className="mt-6 grid gap-3">
                  {/* Online Payment */}
                  <button
                    type="button"
                    onClick={handleOnlinePayment}
                    disabled={loading || !cartItemsList?.length}
                    className="
                      flex w-full items-center justify-center gap-2
                      rounded-xl bg-green-600 px-4 py-3.5
                      text-sm font-bold text-white
                      shadow-lg shadow-green-600/20
                      dark:shadow-blue-600/10
                      cursor-pointer
                      transition-all duration-200
                      hover:bg-green-700 active:scale-[0.98]
                      disabled:cursor-not-allowed disabled:opacity-50
                      dark:bg-blue-600 dark:hover:bg-blue-700
                    "
                  >
                    <FiCreditCard size={18} />
                    {loading
                      ? t("checkout.pleaseWait")
                      : t("checkout.payOnline")}
                  </button>

                  {/* Cash On Delivery */}
                  <button
                    type="button"
                    onClick={handleCashOnDeliverry}
                    disabled={loading || !cartItemsList?.length}
                    className="
                      flex w-full items-center justify-center gap-2
                      rounded-xl border border-green-600
                      bg-white px-4 py-3.5
                      text-sm font-bold text-green-700
                      cursor-pointer
                      transition-all duration-200
                      hover:bg-green-50 active:scale-[0.98]
                      disabled:cursor-not-allowed disabled:opacity-50
                      dark:border-blue-500 dark:bg-neutral-900
                      dark:text-blue-400 dark:hover:bg-blue-500/10
                    "
                  >
                    <FiTruck size={18} />
                    {t("checkout.cashOnDelivery")}
                  </button>
                </div>

                {/* Secure Checkout */}
                <p className="mt-4 text-center text-[10px] text-gray-400">
                  {t("checkout.secureCheckout")}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ================= ADD ADDRESS MODAL ================= */}
      {openAddress && (
        <AddAdress close={() => setOpenAddress(false)} />
      )}
    </section>
  );
};

export default CheakoutPage;
