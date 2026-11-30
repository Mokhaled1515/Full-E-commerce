

import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { FaRegUserCircle } from "react-icons/fa";
import {
  FiUpload,
  FiZoomIn,
  FiZoomOut,
  FiMove,
  FiCheck,
  FiRotateCcw,
  FiCamera,
} from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import Axios from "../utils/Axios";
import SummaryApi from "./Common/SummerCommon.js";
import AxiosToastError from "../utils/AxiosToatsError.js";
import { updateAvatar } from "../store/UserSlice.js";
import toast from "react-hot-toast";

const UserProfileAvatarEdit = ({ close }) => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  const fileInputRef = useRef(null);
  const imageRef = useRef(null);
  const dragRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [imageDimensions, setImageDimensions] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const SIZE = 240;

  const baseScale = imageDimensions
    ? Math.max(
      SIZE / imageDimensions.width,
      SIZE / imageDimensions.height
    )
    : 1;

  const scale = baseScale * zoom;

  const imageWidth = imageDimensions
    ? imageDimensions.width * scale
    : SIZE;

  const imageHeight = imageDimensions
    ? imageDimensions.height * scale
    : SIZE;

  const clampPosition = (x, y, currentZoom = zoom) => {
    if (!imageDimensions) return { x: 0, y: 0 };

    const currentScale = baseScale * currentZoom;
    const width = imageDimensions.width * currentScale;
    const height = imageDimensions.height * currentScale;

    const maxX = Math.max(0, (width - SIZE) / 2);
    const maxY = Math.max(0, (height - SIZE) / 2);

    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(t("avatarEdit.invalidImage"));
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error(t("avatarEdit.imageTooLarge"));
      e.target.value = "";
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      setPreviewUrl(objectUrl);
      setImageDimensions({
        width: image.naturalWidth,
        height: image.naturalHeight,
      });
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      toast.error(t("avatarEdit.loadError"));
    };

    image.src = objectUrl;
    e.target.value = "";
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handlePointerDown = (e) => {
    if (!previewUrl || loading) return;

    e.currentTarget.setPointerCapture(e.pointerId);

    dragRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startX: position.x,
      startY: position.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;

    const deltaX = e.clientX - dragRef.current.pointerX;
    const deltaY = e.clientY - dragRef.current.pointerY;

    setPosition(
      clampPosition(
        dragRef.current.startX + deltaX,
        dragRef.current.startY + deltaY
      )
    );
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleZoomChange = (value) => {
    const nextZoom = Number(value);
    setZoom(nextZoom);

    setPosition((prev) =>
      clampPosition(prev.x, prev.y, nextZoom)
    );
  };

  const handleReset = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleClose = () => {
    if (loading) return;
    close?.();
  };

  // const handleSave = async () => {
  //   if (!imageRef.current || !imageDimensions || !previewUrl) {
  //     toast.error(t("avatarEdit.selectImageFirst"));
  //     return;
  //   }

  //   try {
  //     setLoading(true);

  //     const canvas = document.createElement("canvas");
  //     const context = canvas.getContext("2d");

  //     if (!context) {
  //       throw new Error(t("avatarEdit.processError"));
  //     }

  //     const outputSize = 512;
  //     canvas.width = outputSize;
  //     canvas.height = outputSize;

  //     const sourceX =
  //       ((imageWidth - SIZE) / 2 - position.x) / scale;

  //     const sourceY =
  //       ((imageHeight - SIZE) / 2 - position.y) / scale;

  //     const sourceWidth = SIZE / scale;
  //     const sourceHeight = SIZE / scale;

  //     context.drawImage(
  //       imageRef.current,
  //       sourceX,
  //       sourceY,
  //       sourceWidth,
  //       sourceHeight,
  //       0,
  //       0,
  //       outputSize,
  //       outputSize
  //     );

  //     const blob = await new Promise((resolve) => {
  //       canvas.toBlob(resolve, "image/jpeg", 0.92);
  //     });

  //     if (!blob) {
  //       throw new Error(t("avatarEdit.cropError"));
  //     }

  //     const formData = new FormData();
  //     formData.append("avatar", blob, "profile-avatar.jpg");

  //     const response = await Axios({
  //       ...SummaryApi.uploadAvatar,
  //       data: formData,
  //     });

  //     const responseData = response.data;

  //     if (responseData.success) {
  //       dispatch(updateAvatar(responseData.data.avatar));

  //       toast.success(
  //         responseData.message || t("avatarEdit.updateSuccess")
  //       );

  //       close?.();
  //     } else {
  //       toast.error(
  //         responseData.message || t("avatarEdit.updateFailed")
  //       );
  //     }
  //   } catch (error) {
  //     AxiosToastError(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };



  const handleSave = async () => {
    if (!imageRef.current || !imageDimensions || !previewUrl) {
      toast.error(t("avatarEdit.selectImageFirst"));
      return;
    }

    try {
      setLoading(true);

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      if (!context) {
        toast.error(t("avatarEdit.processError"));
        return;
      }

      const outputSize = 512;
      canvas.width = outputSize;
      canvas.height = outputSize;

      const sourceX =
        ((imageWidth - SIZE) / 2 - position.x) / scale;

      const sourceY =
        ((imageHeight - SIZE) / 2 - position.y) / scale;

      const sourceWidth = SIZE / scale;
      const sourceHeight = SIZE / scale;

      context.drawImage(
        imageRef.current,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        outputSize,
        outputSize
      );

      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", 0.92);
      });

      if (!blob) {
        toast.error(t("avatarEdit.cropError"));
        return;
      }

      const formData = new FormData();
      formData.append("avatar", blob, "profile-avatar.jpg");

      const response = await Axios({
        ...SummaryApi.uploadAvatar,
        data: formData,
      });

      const responseData = response.data;

      if (responseData.success) {
        dispatch(updateAvatar(responseData.data.avatar));

        toast.success(t("avatarEdit.updateSuccess"));
        close?.();
      } else {
        toast.error(t("avatarEdit.updateFailed"));
      }
    } catch (error) {
      console.error("Avatar update error:", error);
      toast.error(t("avatarEdit.updateFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="
          flex w-full max-w-md flex-col
          max-h-[calc(100dvh-24px)]
          overflow-hidden rounded-2xl
          border border-gray-200 bg-white shadow-2xl
          dark:border-neutral-700 dark:bg-neutral-900
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FiCamera size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                {t("avatarEdit.title")}
              </h2>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t("avatarEdit.subtitle")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label={t("avatarEdit.close")}
            className="rounded-xl p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-red-500/10"
          >
            <IoMdClose size={23} />
          </button>
        </div>

        {/* Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="flex flex-col items-center gap-5 p-4 sm:p-5">

            {/* Image Preview */}
            <div className="flex w-full flex-col items-center gap-3">
              <div
                className="
                  relative h-[240px] w-[240px]
                  max-w-full shrink-0 overflow-hidden
                  rounded-full border-4 border-green-500
                  bg-gray-100 shadow-lg
                  cursor-grab active:cursor-grabbing
                  dark:border-blue-600 dark:bg-neutral-800
                "
                style={{ touchAction: "none" }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                {previewUrl ? (
                  <img
                    ref={imageRef}
                    src={previewUrl}
                    alt={t("avatarEdit.previewAlt")}
                    draggable="false"
                    className="pointer-events-none absolute left-1/2 top-1/2 max-w-none select-none"
                    style={{
                      width: `${imageWidth}px`,
                      height: `${imageHeight}px`,
                      transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px)`,
                    }}
                  />
                ) : user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || t("avatarEdit.userAlt")}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <FaRegUserCircle
                      size={100}
                      className="text-gray-400"
                    />
                  </div>
                )}
              </div>

              <p className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <FiMove />
                {t("avatarEdit.dragHint")}
              </p>
            </div>

            {/* Zoom Controls */}
            {previewUrl && (
              <div className="w-full rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/70">
                <div className="mb-4 flex items-center justify-between">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-200">
                    {t("avatarEdit.zoom")}
                  </label>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-1.5 text-xs font-semibold text-green-600 transition hover:text-green-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <FiRotateCcw />
                    {t("avatarEdit.reset")}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <FiZoomOut className="shrink-0 text-gray-500" />

                  <input
                    type="range"
                    min="1"
                    max="3"
                    step="0.01"
                    value={zoom}
                    onChange={(e) => handleZoomChange(e.target.value)}
                    className="w-full cursor-pointer accent-green-600 dark:accent-blue-600"
                  />

                  <FiZoomIn className="shrink-0 text-gray-500" />
                </div>

                <p className="mt-3 text-center text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {Math.round(zoom * 100)}%
                </p>
              </div>
            )}

            {/* Select Image */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              disabled={loading}
              onClick={() => fileInputRef.current?.click()}
              className="
                flex w-full shrink-0 items-center justify-center gap-2
                rounded-xl border border-green-500 px-4 py-3
                text-sm font-bold text-green-600 transition
                hover:bg-green-50 disabled:cursor-not-allowed
                disabled:opacity-50
                dark:border-blue-500 dark:text-blue-400
                dark:hover:bg-blue-500/10
              "
            >
              <FiUpload size={18} />
              {previewUrl
                ? t("avatarEdit.chooseAnother")
                : t("avatarEdit.selectPhoto")}
            </button>

            <p className="text-center text-xs text-gray-400">
              {t("avatarEdit.fileHint")}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 gap-3 border-t border-gray-100 bg-white p-3 sm:p-4 dark:border-neutral-800 dark:bg-neutral-900">
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="
              flex-1 rounded-xl border border-gray-200 px-3 py-3
              text-sm font-bold text-gray-600 transition
              hover:bg-gray-50 disabled:opacity-50
              dark:border-neutral-700 dark:text-gray-300
              dark:hover:bg-neutral-800
            "
          >
            {t("avatarEdit.cancel")}
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!previewUrl || loading}
            className="
              flex flex-1 items-center justify-center gap-2
              rounded-xl bg-green-600 px-3 py-3
              text-sm font-bold text-white shadow-sm transition
              hover:bg-green-700 disabled:cursor-not-allowed
              disabled:opacity-50
              dark:bg-blue-600 dark:hover:bg-blue-700
            "
          >
            <FiCheck size={18} />
            {loading
              ? t("avatarEdit.saving")
              : t("avatarEdit.save")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default UserProfileAvatarEdit;
