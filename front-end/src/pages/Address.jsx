
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  FiMapPin,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiPhone,
  FiMap,
  FiGlobe,
  FiHome,
} from "react-icons/fi";
import { MdDelete } from "react-icons/md";

import AddAdress from "../components/AddAdress";
import EditAddressDetails from "../components/EditAddressDetails";
import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToatsError";
import { useGlobalContext } from "../provider/GlobalProvider";

const Address = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const addressList = useSelector(
    (state) => state.addresses.addressList
  ) || [];

  const [openAddress, setOpenAddress] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editData, setEditData] = useState({});
  const [deletingId, setDeletingId] = useState(null);

  const { fetchAddress } = useGlobalContext();

  // Delete Address
  const handleDisableAddress = async (id) => {
    try {
      setDeletingId(id);

      const response = await Axios({
        ...SummaryApi.deleteAddress,
        data: {
          _id: id,
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        toast.success(t("address.removeSuccess"));

        if (fetchAddress) {
          fetchAddress();
        }
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setDeletingId(null);
    }
  };

  const activeAddresses = addressList.filter(
    (address) => address.status
  );

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-full bg-slate-50 p-3 dark:bg-slate-950 sm:p-5"
    >
      <div className="mx-auto w-full space-y-5">

        {/* HEADER */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-cyan-500/10 dark:text-cyan-400">
              <FiMapPin size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white sm:text-2xl">
                {t("address.title")}
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {t("address.description")}
              </p>
            </div>
          </div>

          <button
            onClick={() => setOpenAddress(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 dark:bg-blue-600 cursor-pointer dark:hover:bg-cyan-600"
          >
            <FiPlus size={18} />
            {t("address.addAddress")}
          </button>
        </div>

        {/* ADDRESS COUNT */}
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <FiHome className="text-emerald-600 dark:text-blue-600" size={18} />

            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {t("address.savedAddresses")}
            </span>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold dark:text-blue-600 text-emerald-700 dark:bg-blue-300/10">
            {activeAddresses.length}
          </span>
        </div>

        {/* ADDRESS LIST */}
        {activeAddresses.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {activeAddresses.map((address, index) => (
              <div
                key={address._id || `address-${index}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/30"
              >
                {/* TOP ACCENT */}
                <div className="h-1 bg-emerald-500 dark:bg-cyan-500" />

                <div className="p-4 sm:p-5">

                  {/* CARD HEADER */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-blue-500/10 dark:text-blue-400">
                        <FiMapPin size={19} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-800 dark:text-white">
                          {t("address.addressNumber", {
                            number: index + 1,
                          })}
                        </h3>


                        <p className="text-xs text-slate-400">
                          {t("address.savedAddress")}
                        </p>

                      </div>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-cyan-400">
                      {t("address.active")}
                    </span>

                  </div>

                  {/* ADDRESS DETAILS */}
                  <div className="space-y-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">

                    <div className="flex items-start gap-2.5">
                      <FiHome
                        size={16}
                        className="mt-0.5 shrink-0 text-emerald-600 dark:text-cyan-400"
                      />

                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">
                          {t("address.addressLine")}
                        </p>

                        <p className="mt-0.5 break-words text-sm font-medium text-slate-700 dark:text-slate-200">
                          {address.address_line || "-"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="flex items-start gap-2.5">
                        <FiMap
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-600 dark:text-cyan-600"
                        />

                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">
                            {t("address.city")}
                          </p>

                          <p className="mt-0.5 break-words text-sm font-medium text-slate-700 dark:text-slate-200">
                            {address.city || "-"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <FiMapPin
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-600 dark:text-cyan-600"
                        />

                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">
                            {t("address.governorate")}
                          </p>

                          <p className="mt-0.5 break-words text-sm font-medium text-slate-700 dark:text-slate-200">
                            {address.state || "-"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <FiGlobe
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-600 dark:text-cyan-600"
                        />

                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">
                            {t("address.country")}
                          </p>

                          <p className="mt-0.5 break-words text-sm font-medium text-slate-700 dark:text-slate-200">
                            {address.country || "-"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <FiMapPin
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-600 dark:text-cyan-600"
                        />

                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">
                            {t("address.pincode")}
                          </p>

                          <p className="mt-0.5 break-words text-sm font-medium text-slate-700 dark:text-slate-200">
                            {address.pincode || "-"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 border-t border-slate-200 pt-3 dark:border-slate-700">
                      <FiPhone
                        size={16}
                        className="mt-0.5 shrink-0 text-emerald-600 dark:text-cyan-600"
                      />

                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">
                          {t("address.mobile")}
                        </p>

                        <p className="mt-0.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {address.mobile || "-"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => {
                        setEditData(address);
                        setOpenEdit(true);
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-200 dark:bg-blue-500/40 bg-emerald-50 px-3 py-2.5 text-sm font-semibold dark:text-white cursor-pointer text-emerald-700 transition hover:bg-emerald-100 dark:border-cyan-500/20 dark:hover:bg-cyan-800"
                    >
                      <FiEdit2 size={16} />
                      {t("address.edit")}
                    </button>

                    <button
                      onClick={() => handleDisableAddress(address._id)}
                      disabled={deletingId === address._id}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                    >
                      <FiTrash2 size={16} />
                      {deletingId === address._id
                        ? t("address.deleting")
                        : t("address.delete")}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <FiMapPin size={30} />
            </div>

            <h3 className="font-bold text-slate-800 dark:text-white">
              {t("address.noAddresses")}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              {t("address.noAddressesDescription")}
            </p>

            <button
              onClick={() => setOpenAddress(true)}
              className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <FiPlus size={18} />
              {t("address.addAddress")}
            </button>
          </div>
        )}

        {/* ADD ADDRESS MODAL */}
        {openAddress && (
          <AddAdress
            close={() => setOpenAddress(false)}
          />
        )}

        {/* EDIT ADDRESS MODAL */}
        {openEdit && (
          <EditAddressDetails
            data={editData}
            close={() => setOpenEdit(false)}
          />
        )}
      </div>
    </section>
  );
};

export default Address;
