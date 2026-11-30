
import React from "react";
import { IoMdClose } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useGlobalContext } from "../provider/GlobalProvider";
import { DisplayPriceInRupees } from "../utils/DisplayPriceInRupees";
import { FaCaretLeft, FaCaretRight } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import AddToCartButton from "./AddToCartButton";
import { pricewithDiscount } from "../utils/PriceWithDiscount";
import imageEmpty from "../assets/empty_cart.webp";
import toast from "react-hot-toast";

const DisplayCartItem = ({ close }) => {
  const { notDiscountTotalPrice, totalPrice, totalQty } = useGlobalContext();

  const cartItem = useSelector((state) => state.cartItem.cart);
  const user = useSelector((state) => state.user);

  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");
  const hasItems = cartItem?.length > 0;

  const handleClose = () => {
    if (close) {
      close();
    } else {
      navigate("/");
    }
  };

  // const redirectToCheckoutPage = () => {
  //   if (user?._id) {
  //     navigate("/cheakout");
  //     handleClose();
  //     return;
  //   }

  //   toast(t("cart.pleaseLogin"));
  // };



const redirectToCheckoutPage = () => {
  if (!user?._id) {
    toast(t("cart.pleaseLogin"));
    return;
  }

  // اقفل السلة بدون الرجوع للصفحة الرئيسية
  close?.();

  // انتقل إلى صفحة الدفع
  navigate("/cheakout");
};


  const getProductName = (product) => {
    if (isArabic) {
      return product?.nameAr || product?.name || "";
    }

    return product?.nameEn || product?.name || "";
  };

  const getProductUnit = (product) => {
    if (isArabic) {
      return product?.unitAr || product?.unit || "";
    }

    return product?.unitEn || product?.unit || "";
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
    >
      <div
        className={`flex flex-col bg-white w-full max-w-sm h-screen max-h-screen dark:bg-neutral-950 dark:text-white shadow-2xl ${
          isArabic ? "mr-auto" : "ml-auto"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-950 shrink-0">
          <div>
            <h2 className="font-bold text-lg text-gray-800 dark:text-white">
              {t("cart.title")}
            </h2>

            <p className="text-xs text-gray-400 mt-0.5">
              {t("cart.itemsCount", { count: totalQty || 0 })}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t("cart.close")}
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-gray-300 transition-colors cursor-pointer"
          >
            <IoMdClose size={21} />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 min-h-0 bg-gray-50 dark:bg-neutral-900 p-3 flex flex-col gap-3 overflow-y-auto">
          {hasItems ? (
            <>
              {/* Savings */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-green-50 border border-green-100 dark:bg-blue-500/10 dark:border-blue-500/20 rounded-xl text-green-700 dark:text-blue-300">
                <p className="text-sm font-medium">
                  {t("cart.totalSavings")}
                </p>

                <p className="font-bold text-sm whitespace-nowrap">
                  {DisplayPriceInRupees(
                    notDiscountTotalPrice - totalPrice
                  )}
                </p>
              </div>

              {/* Cart Products */}
              <div className="bg-white dark:bg-neutral-950 rounded-xl border border-gray-100 dark:border-neutral-800 p-3 grid gap-4">
                {cartItem.map((item) => {
                  const product = item?.productId;

                  if (!product) return null;

                  return (
                    <div
                      key={item?._id + "cartItemDisplay"}
                      className="flex items-center gap-3 w-full"
                    >
                      {/* Product Image */}
                      <div className="w-[68px] h-[68px] min-w-[68px] rounded-xl bg-gray-50 dark:bg-neutral-800 border border-gray-100 dark:border-neutral-700 overflow-hidden">
                        <img
                          src={product?.image?.[0]}
                          alt={getProductName(product)}
                          className="w-full h-full object-contain p-1"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">
                          {getProductName(product)}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {getProductUnit(product)}
                        </p>

                        <p className="font-bold text-sm text-green-700 dark:text-blue-400 mt-1">
                          {DisplayPriceInRupees(
                            pricewithDiscount(
                              product?.price,
                              product?.discount
                            )
                          )}
                        </p>
                      </div>

                      {/* Quantity */}
                      <div className="shrink-0">
                        <AddToCartButton data={product} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bill Details */}
              <div className="bg-white dark:bg-neutral-950 border border-gray-100 dark:border-neutral-800 rounded-xl p-4">
                <h3 className="font-bold text-sm text-gray-800 dark:text-white mb-4">
                  {t("cart.billDetails")}
                </h3>


                

                <div className="flex items-center justify-between gap-3 text-sm mb-3">
                  <p className="text-gray-500 dark:text-gray-400">
                    {t("cart.itemsTotal")}
                  </p>

                  <div className="flex items-center gap-2 flex-wrap justify-end">
                    <span className="line-through text-xs text-gray-400">
                      {DisplayPriceInRupees(notDiscountTotalPrice)}
                    </span>

                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      {DisplayPriceInRupees(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm mb-3">
                  <p className="text-gray-500 dark:text-gray-400">
                    {t("cart.quantityTotal")} 
                  </p>

                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    {totalQty} {t("cart.items")}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm mb-4">
                  <p className="text-gray-500 dark:text-gray-400">
                    {t("cart.deliveryCharge")}
                  </p>

                  <p className="font-semibold text-green-600 dark:text-blue-400">
                    {t("cart.free")}
                  </p>
                </div>

                <div className="pt-3 border-t border-dashed border-gray-200 dark:border-neutral-700 flex items-center justify-between gap-3">
                  <p className="font-bold text-gray-800 dark:text-white">
                    {t("cart.grandTotal")}
                  </p>

                  <p className="font-bold text-lg text-green-700 dark:text-blue-400">
                    {DisplayPriceInRupees(totalPrice)}
                  </p>
                </div>
              </div>
            </>
          ) : (
            /* Empty Cart */
            <div className="flex-1 min-h-[350px] bg-white dark:bg-neutral-950 border border-gray-100 dark:border-neutral-800 rounded-xl flex flex-col justify-center items-center p-6 text-center">
              <img
                src={imageEmpty}
                alt={t("cart.emptyCart")}
                className="w-full max-w-[230px] h-52 object-contain"
              />

              <h3 className="text-base font-bold text-gray-800 dark:text-white mt-3">
                {t("cart.emptyTitle")}
              </h3>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                {t("cart.emptyDescription")}
              </p>

              <button
                type="button"
                onClick={() => {
                  handleClose();
                  navigate("/");
                }}
                className="mt-5 cursor-pointer bg-green-600 hover:bg-green-700 dark:bg-blue-600 dark:hover:bg-blue-700 px-6 py-2.5 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm"
              >
                {t("cart.shopNow")}
              </button>
            </div>
          )}
        </div>

        {/* Checkout Footer */}
        {hasItems && (
          <div className="p-3 bg-white dark:bg-neutral-950 border-t border-gray-100 dark:border-neutral-800 shrink-0">
            <div className="bg-green-700 hover:bg-green-800 dark:bg-blue-700 dark:hover:bg-blue-800 text-white px-4 py-3.5 rounded-xl flex items-center justify-between gap-4 transition-colors shadow-sm">
              <div>
                <p className="text-xs text-white/70 mb-0.5">
                  {t("cart.totalAmount")}
                </p>

                <p className="font-bold text-lg">
                  {DisplayPriceInRupees(totalPrice)}
                </p>
              </div>

              <button
                type="button"
                onClick={redirectToCheckoutPage}
                className="flex items-center gap-2 cursor-pointer bg-white text-green-800 dark:text-blue-800 px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-100 transition-colors"
              >
                {t("cart.proceed")}

                {isArabic ? (
                  <FaCaretLeft size={16} />
                ) : (
                  <FaCaretRight size={16} />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DisplayCartItem;

