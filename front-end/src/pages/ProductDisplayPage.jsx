
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaAngleRight,
  FaAngleLeft,
} from "react-icons/fa";
import {
  FiCalendar,
  FiTag,
  FiTruck,
  FiAward,
  FiGrid,
} from "react-icons/fi";

import SummaryApi from "../components/Common/SummerCommon";
import AxiosToastError from "../utils/AxiosToatsError";
import Axios from "../utils/Axios";
import { DisplayPriceInRupees } from "../utils/DisplayPriceInRupees";
import Divider from "../components/Divider";
import image1 from "../assets/minute_delivery.png";
import image2 from "../assets/Best_Prices_Offers.png";
import image3 from "../assets/Wide_Assortment.png";
import { pricewithDiscount } from "../utils/PriceWithDiscount";
import AddToCartButton from "../components/AddToCartButton";
import { formatProductDate } from "../utils/FormatDate";

const ProductDisplayPage = () => {
  const params = useParams();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  const productId = params?.product?.split("-")?.slice(-1)[0];

  const [data, setData] = useState({
    name: "",
    image: [],
    more_details: {},
  });

  const [image, setImage] = useState(0);
  const [loading, setLoading] = useState(true);

  const imageContainer = useRef(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!productId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const response = await Axios({
          ...SummaryApi.getProductDetails,
          data: {
            productId,
          },
        });

        const responseData = response?.data;

        if (responseData?.success) {
          setData(responseData.data);
          setImage(0);
        }
      } catch (error) {
        AxiosToastError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [productId]);

  const handleScrollRight = () => {
    imageContainer.current?.scrollBy({
      left: 180,
      behavior: "smooth",
    });
  };

  const handleScrollLeft = () => {
    imageContainer.current?.scrollBy({
      left: -180,
      behavior: "smooth",
    });
  };

  const ProductAdditionalDetails = () => (
    <div className="grid gap-4">
      <div>
        <h3 className="mb-1 font-semibold text-gray-800 dark:text-white">
          {t("productDetails.description")}
        </h3>

        <p className="break-words text-start text-sm leading-7 text-gray-600 sm:text-base dark:text-gray-300">
          {data.description || t("productDetails.noDescription")}
        </p>
      </div>

      <div>
        <h3 className="mb-1 font-semibold text-gray-800 dark:text-white">
          {t("productDetails.unit")}
        </h3>

        <p className="text-start text-sm text-gray-600 sm:text-base dark:text-gray-300">
          {data.unit || "-"}
        </p>
      </div>

      {data?.more_details &&
        Object.keys(data.more_details).map((element) => (
          <div key={element}>
            <h3 className="mb-1 break-words text-start font-semibold text-gray-800 dark:text-white">
              {element}
            </h3>

            <p className="break-words text-start text-sm leading-7 text-gray-600 sm:text-base dark:text-gray-300">
              {data.more_details[element]}
            </p>
          </div>
        ))}
    </div>
  );

  const features = [
    {
      image: image1,
      icon: FiTruck,
      title: t("productDetails.fastDelivery"),
      description: t("productDetails.fastDeliveryDescription"),
    },
    {
      image: image2,
      icon: FiAward,
      title: t("productDetails.bestPrices"),
      description: t("productDetails.bestPricesDescription"),
    },
    {
      image: image3,
      icon: FiGrid,
      title: t("productDetails.wideAssortment"),
      description: t("productDetails.wideAssortmentDescription"),
    },
  ];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="
        container mx-auto
        w-full max-w-full
        overflow-x-hidden
        px-3 py-5
        sm:px-5 sm:py-7
        lg:px-6
      "
    >
      {loading ? (
        <div className="grid grid-cols-1 animate-pulse gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="h-72 rounded-2xl bg-gray-200 sm:h-96 lg:h-[550px] dark:bg-neutral-800" />

          <div className="space-y-5 py-4">
            <div className="h-6 w-32 rounded-lg bg-gray-200 dark:bg-neutral-800" />
            <div className="h-10 w-3/4 rounded-lg bg-gray-200 dark:bg-neutral-800" />
            <div className="h-6 w-1/3 rounded-lg bg-gray-200 dark:bg-neutral-800" />
            <div className="h-20 rounded-xl bg-gray-200 dark:bg-neutral-800" />
            <div className="h-12 w-40 rounded-xl bg-gray-200 dark:bg-neutral-800" />
          </div>
        </div>
      ) : (
        <div
          className="
            grid grid-cols-1
            items-start
            gap-6
            lg:grid-cols-2 lg:gap-10
          "
        >
          <div className="w-full min-w-0">
            {/* Main Product Image */}
            <div
              className="
                relative
                flex w-full
                h-72 items-center justify-center
                overflow-hidden
                rounded-2xl
                border border-gray-200
                bg-white p-4
                shadow-sm
                sm:h-96
                lg:h-[550px]
                dark:border-gray-700
                dark:bg-neutral-800
              "
            >
              {data.image?.length > 0 ? (
                <img
                  src={data.image[image] || data.image[0]}
                  alt={data.name || t("productDetails.product")}
                  className="
                    h-full w-full
                    object-contain
                    transition-transform duration-500
                  "
                />
              ) : (
                <div className="text-sm text-gray-400">
                  {t("productDetails.noImage")}
                </div>
              )}

              {data.discount > 0 && (
                <div
                  className={`
                    absolute top-4
                    flex items-center gap-1.5
                    rounded-full
                    bg-red-500
                    px-3 py-1.5
                    text-xs font-bold
                    text-white
                    shadow-md
                    ${isArabic ? "right-4" : "left-4"}
                  `}
                >
                  <FiTag size={13} />
                  {data.discount}% {t("productDetails.off")}
                </div>
              )}

              {data.stock === 0 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                  <span className="rounded-full bg-white px-5 py-2 text-sm font-bold text-red-600 shadow-lg">
                    {t("productDetails.outOfStock")}
                  </span>
                </div>
              )}
            </div>

            {data.image?.length > 1 && (
              <div className="relative mt-4 w-full min-w-0">
                <div
                  ref={imageContainer}
                  className="
                    flex w-full
                    items-center gap-3
                    overflow-x-auto
                    overflow-y-hidden
                    scroll-smooth
                    scrollbar-none
                    px-1 py-2
                  "
                >
                  {data.image.map((img, index) => (
                    <button
                      type="button"
                      onClick={() => setImage(index)}
                      key={img + index}
                      aria-label={t("productDetails.showImage", {
                        number: index + 1,
                      })}
                      aria-pressed={image === index}
                      className={`
                        relative
                        h-16 w-16
                        flex-shrink-0
                        overflow-hidden
                        rounded-xl
                        border-2
                        bg-white p-1
                        transition-all duration-200
                        sm:h-20 sm:w-20
                        dark:bg-neutral-800
                        ${image === index
                          ? "border-green-500 shadow-md dark:border-green-400"
                          : "border-gray-200 hover:border-green-300 dark:border-gray-700"
                        }
                      `}
                    >
                      <img
                        src={img}
                        alt={t("productDetails.thumbnail", {
                          number: index + 1,
                        })}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>

                <div className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden items-center justify-between lg:flex">
                  <button
                    type="button"
                    onClick={handleScrollLeft}
                    aria-label={t("productDetails.scrollLeft")}
                    className="
                      pointer-events-auto
                      flex h-9 w-9 items-center justify-center
                      rounded-full
                      bg-white
                      text-gray-700
                      shadow-lg
                      transition-colors
                      hover:bg-green-500
                      hover:text-white
                      dark:bg-neutral-700
                      dark:text-white
                    "
                  >
                    <FaAngleLeft />
                  </button>

                  <button
                    type="button"
                    onClick={handleScrollRight}
                    aria-label={t("productDetails.scrollRight")}
                    className="
                      pointer-events-auto
                      flex h-9 w-9 items-center justify-center
                      rounded-full
                      bg-white
                      text-gray-700
                      shadow-lg
                      transition-colors
                      hover:bg-green-500
                      hover:text-white
                      dark:bg-neutral-700
                      dark:text-white
                    "
                  >
                    <FaAngleRight />
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:block dark:border-gray-700 dark:bg-neutral-800">
              <h2 className="mb-5 border-b border-gray-100 pb-3 text-start text-lg font-bold text-gray-800 dark:border-gray-700 dark:text-white">
                {t("productDetails.productInformation")}
              </h2>

              <ProductAdditionalDetails />
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-5">
            <div
              className="
                w-full min-w-0
                rounded-2xl
                border border-gray-200
                bg-white
                p-4 shadow-sm
                sm:p-6
                dark:border-gray-700
                dark:bg-neutral-800
              "
            >
              <div className="mb-4">
                <span
                  className="
                    inline-flex items-center gap-2
                    rounded-lg
                    bg-green-50
                    px-3 py-2
                    text-xs font-medium
                    text-green-700
                    sm:text-sm
                    dark:bg-blue-500/10
                    dark:text-blue-400
                  "
                >
                  <FiCalendar size={14} />
                  {formatProductDate(data.createdAt)}
                </span>
              </div>

              <h1
                className="
                  break-words
                  text-start
                  text-xl font-bold
                  leading-relaxed
                  text-gray-900
                  sm:text-2xl
                  lg:text-3xl
                  dark:text-white
                "
              >
                {data.name}
              </h1>

              <p className="mt-2 text-start text-sm text-gray-500 sm:text-base dark:text-gray-400">
                {data.unit}
              </p>

              <div className="my-5">
                <Divider />
              </div>

              <div className="w-full">
                <p className="mb-3 text-start text-sm font-semibold text-gray-500 dark:text-gray-400">
                  {t("productDetails.price")}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="
                      rounded-xl
                      border border-green-200
                      bg-green-50
                      px-4 py-3
                      dark:border-blue-500/30
                      dark:bg-blue-500/10
                    "
                  >
                    <p className="text-xl font-bold text-green-700 sm:text-2xl dark:text-blue-400">
                      {DisplayPriceInRupees(
                        pricewithDiscount(data.price, data.discount)
                      )}
                    </p>
                  </div>

                  {data.discount > 0 && (
                    <>
                      <p className="text-sm text-gray-400 line-through sm:text-base">
                        {DisplayPriceInRupees(data.price)}
                      </p>

                      <span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-500 dark:bg-red-500/10 dark:text-red-400">
                        {t("productDetails.save")} {data.discount}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-6">
                {data.stock === 0 ? (
                  <p className="rounded-xl bg-red-50 px-4 py-3 text-center font-semibold text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    {t("productDetails.unavailable")}
                  </p>
                ) : (
                  <AddToCartButton data={data} />
                )}
              </div>
            </div>

            <div
              className="
                rounded-2xl
                border border-gray-200
                bg-white
                p-4 shadow-sm
                sm:p-6
                dark:border-gray-700
                dark:bg-neutral-800
              "
            >
              <h2 className="mb-5 text-start text-lg font-bold text-gray-800 dark:text-white">
                {t("productDetails.whyNoury")}
              </h2>

              <div className="grid gap-5">
                {features.map((feature, index) => {
                  const FeatureIcon = feature.icon;

                  return (
                    <div
                      key={index}
                      className="flex min-w-0 items-center gap-4"
                    >
                      <div
                        className="
                          flex h-16 w-16 flex-shrink-0
                          items-center justify-center
                          rounded-xl
                          bg-green-50 p-2
                          sm:h-20 sm:w-20
                          dark:bg-neutral-700
                        "
                      >
                        <img
                          src={feature.image}
                          alt={feature.title}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="flex items-center gap-2 text-start text-sm font-semibold text-gray-800 sm:text-base dark:text-white">
                          <FeatureIcon className="shrink-0 text-green-600 dark:text-green-400" />
                          {feature.title}
                        </h3>

                        <p className="mt-1 text-start text-xs leading-6 text-gray-500 sm:text-sm dark:text-gray-400">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5 lg:hidden dark:border-gray-700 dark:bg-neutral-800">
              <h2 className="mb-5 border-b border-gray-100 pb-3 text-start text-lg font-bold text-gray-800 dark:border-gray-700 dark:text-white">
                {t("productDetails.productInformation")}
              </h2>

              <ProductAdditionalDetails />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductDisplayPage;
