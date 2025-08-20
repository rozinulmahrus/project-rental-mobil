"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import useSWR from "swr";
import IconEdit from "@/components/icon/iconEdit";
import IconDelete from "@/components/icon/iconDelete";
import SearchBar from "@/components/SearchBar/SearchBar";
import { useSearchParams } from "next/navigation";
import CircularProgress from "@/components/CircularProgress";
import withProtected from "@/hoc/withProtected";
import { format } from "date-fns";
import Select from "react-select";
import { Timestamp } from "firebase/firestore";
import Link from "next/link";
import IconDownload from "@/components/icon/IconDownload";

export function Peminjaman() {
  const [isOpen, setIsOpen] = useState("");
  const [params, setParams] = useState([]);
  const [isModalSuccess, setIsModalSuccess] = useState("");
  const [update, setUpdate] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [rangeDate, setRangeDate] = useState([]);

  const searchParams = useSearchParams();
  const searchUrl = searchParams.getAll("search");

  const fetcher = (url) => fetch(url).then((res) => res.json());
  const { data, isLoading, mutate } = useSWR(
    "/api/pengembalian?search=" + searchUrl[0] + "&filter=" + searchUrl[1],
    fetcher
  );
  const { data: dataPeminjaman, isLoading: isLoadingPeminjaman } = useSWR(
    "/api/peminjaman?filter=status&search=false",
    fetcher
  );
  const { data: dataMobil, isLoading: isLoadingMobil } = useSWR(
    "/api/mobil",
    fetcher
  );
  const peminjamanOption = dataPeminjaman?.data.map((item) => ({
    value: item.id,
    label: item.id + " | " + item.nama,
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tanggal_kembali_timestamp = Timestamp.fromDate(
      new Date(e.target.tanggal_kembali.value)
    );
    const tanggal_dikembalikan_timestamp = Timestamp.fromDate(
      new Date(e.target.tanggal_dikembalikan.value)
    );
    const body = JSON.stringify({
      idPeminjaman: e.target.faktur.value,
      nama: e.target.nama.value,
      nomorTelepon: e.target.nomor_telepon.value,
      tipeKendaraan: e.target.tipe_kendaraan.value,
      platNomor: e.target.plat_nomor.value,
      tanggalKembali: tanggal_kembali_timestamp,
      tanggalDikembalikan: tanggal_dikembalikan_timestamp,
      denda: e.target.denda.value,
    });
    console.log(body);
    const response = await fetch("/api/pengembalian", {
      method: "POST",
      body: JSON.stringify({
        idPeminjaman: e.target.faktur.value,
        nama: e.target.nama.value,
        nomorKTP: e.target.nomor_ktp.value,
        nomorTelepon: e.target.nomor_telepon.value,
        tipeKendaraan: e.target.tipe_kendaraan.value,
        platNomor: e.target.plat_nomor.value,
        tanggalKembali: tanggal_kembali_timestamp,
        tanggalDikembalikan: tanggal_dikembalikan_timestamp,
        denda: e.target.denda.value,
      }),
    });

    const responseUpdateMobil = await fetch(`/api/mobil/${params.idMobil}`, {
      method: "PUT",
      body: JSON.stringify({
        status: true,
      }),
    });

    const responseUpdatePeminjaman = await fetch(
      `/api/peminjaman/${e.target.faktur.value}`,
      {
        method: "PUT",
        body: JSON.stringify({
          status: true,
        }),
      }
    );

    {
      if (
        response.status === 200 &&
        responseUpdateMobil.status === 200 &&
        responseUpdatePeminjaman.status === 200
      ) {
        setIsOpen("success");
        setParams([]);
      }
    }
  };

  const handleActionEdit = (param) => {
    setUpdate(true);
    setIsOpen("edit");
    setParams(param);
  };

  const handleSubmitUpdate = async (e) => {
    e.preventDefault();
    const response = await fetch(`/api/mobil/${params.id}`, {
      method: "PUT",
      body: JSON.stringify({
        merek: e.target.merek_kendaraan.value,
        jenisKendaraan: e.target.jenis_kendaraan.value,
        tipeKendaraan: e.target.model_kendaraan.value,
        tahunPembuatan: e.target.tahun_pembuatan.value,
        kapasitasMesin: e.target.kapasitas_mesin.value,
        platNomor: e.target.plat_nomor.value,
        harga: e.target.harga.value,
        status: true,
      }),
    });
    {
      response.status === 200 && setIsOpen("success");
      setParams([]);
      setIsModalSuccess("edit");
    }
  };

  const handleActionDelete = (param) => {
    setParams(param);
    setIsOpen("delete");
  };

  const handleDelete = async () => {
    const response = await fetch(`/api/mobil/${params.id}`, {
      method: "DELETE",
    });
    {
      if (response.status === 200) {
        setParams([]);
        setIsModalSuccess("delete");
        setIsOpen("success");
      }
    }
  };

  const handleClose = () => {
    setIsOpen("");
    setIsModalSuccess("");
    mutate();
  };

  const handlePelangganSelectChange = (e) => {
    let data = dataPeminjaman?.data.find((obj) => obj.id === e?.value);
    const tanggalKembali = format(
      new Date(data?.tanggalKembali.seconds * 1000),
      "yyyy-MM-dd"
    );
    const tanggalDikembalikan = format(new Date(), "yyyy-MM-dd");
    const updatedForm = {
      ...params,
      nama: data?.nama,
      nomorKTP: data?.nomorKTP,
      nomorTelepon: data?.nomorTelepon,
      tipeKendaraan: data?.tipeKendaraan,
      platNomor: data?.platNomor,
      tanggalKembali: tanggalKembali,
      tanggalDikembalikan: tanggalDikembalikan,
    };
    setParams(updatedForm);
    setRangeDate({
      ...rangeDate,
      tanggalKembali: tanggalKembali,
      tanggalDikembalikan: tanggalDikembalikan,
    });
  };

  const handleCalculatePrice = () => {
    const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
    const kembali = new Date(rangeDate.tanggalKembali);
    const diKembalikan = new Date(rangeDate.tanggalDikembalikan);
    const detail = dataMobil?.data.find(
      (obj) => obj.platNomor === params.platNomor
    );
    const diffDays = Math.round(Math.abs((kembali - diKembalikan) / oneDay));
    console.log(detail);
    const updatedForm = {
      ...params,
      denda: detail.harga * diffDays,
      idMobil: detail.id,
    };
    setParams(updatedForm);
  };

  const disabled =
    !params.nama ||
    !params.nomorTelepon ||
    !params.tipeKendaraan ||
    !params.platNomor ||
    !rangeDate.tanggalKembali ||
    !rangeDate.tanggalDikembalikan;

  const handleSearch = (e) => {};

  const renderModal = () => {
    return (
      <>
        <Modal isOpen={isOpen === "addPengembalian" || isOpen === "edit"}>
          <form
            className="relative bg-white rounded-lg shadow dark:bg-gray-700"
            onSubmit={(e) => {
              update ? handleSubmitUpdate(e) : handleSubmit(e);
            }}
          >
            <div className="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {isOpen === "addPengembalian"
                  ? "Buat Pengembalian"
                  : "Ubah Pengembalian"}
              </h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ml-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                onClick={() => setIsOpen("")}
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-6 gap-6">
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    No Faktur
                  </label>
                  <Select
                    name="faktur"
                    value={params.faktur}
                    onChange={handlePelangganSelectChange}
                    styles={{
                      input: (base) => ({
                        ...base,
                        "input:focus": {
                          boxShadow: "none",
                        },
                      }),
                    }}
                    options={peminjamanOption}
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Nama
                  </label>
                  <input
                    type="text"
                    name="nama"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    // placeholder="Avanza"
                    required="required"
                    disabled
                    value={params.nama}
                    onChange={(e) =>
                      setParams({ ...params, nama: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Nomor KTP
                  </label>
                  <input
                    type="number"
                    name="nomor_ktp"
                    className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    // placeholder="Avanza"
                    required="required"
                    disabled
                    value={params.nomorKTP}
                    onChange={(e) =>
                      setParams({ ...params, nomorKTP: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Nomor Telepon
                  </label>
                  <input
                    type="number"
                    name="nomor_telepon"
                    className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    // placeholder="Avanza"
                    required="required"
                    disabled
                    value={params.nomorTelepon}
                    onChange={(e) =>
                      setParams({ ...params, nomorTelepon: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Tipe Kendaraan
                  </label>
                  <input
                    type="text"
                    name="tipe_kendaraan"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    // placeholder="1500CC"
                    required="required"
                    disabled
                    value={params.tipeKendaraan}
                    onChange={(e) =>
                      setParams({ ...params, tipeKendaraan: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Plat Nomor
                  </label>
                  <input
                    type="text"
                    name="plat_nomor"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    // placeholder="1500CC"
                    required="required"
                    disabled
                    value={params.platNomor}
                    onChange={(e) =>
                      setParams({ ...params, platNomor: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Tanggal Kembali
                  </label>
                  <input
                    type="date"
                    name="tanggal_kembali"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    required="required"
                    value={params.tanggalKembali}
                    disabled
                    onChange={(e) =>
                      setRangeDate({
                        ...rangeDate,
                        tanggalKembali: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Tanggal DiKembalikan
                  </label>
                  <input
                    type="date"
                    name="tanggal_dikembalikan"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="F 123 AB"
                    required="required"
                    readOnly
                    value={params.tanggalDikembalikan}
                    onChange={(e) =>
                      setRangeDate({
                        ...rangeDate,
                        tanggalDikembalikan: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Denda
                  </label>
                  <input
                    type="number"
                    name="denda"
                    className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    disabled
                    required="required"
                    placeholder="0"
                    value={params.denda}
                    onChange={(e) =>
                      setParams({ ...params, harga: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 p-2" />

                  <button
                    type="button"
                    onClick={() => handleCalculatePrice()}
                    className={`text-white ${
                      disabled
                        ? "bg bg-gray-300"
                        : "bg-green-400 hover:bg-green-500 hover:text-white"
                    } focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5  focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-600`}
                    disabled={disabled ? true : false}
                  >
                    Hitung Denda
                  </button>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center p-6 space-x-2 border-t border-gray-200 rounded-b dark:border-gray-600">
              <button
                type="submit"
                className={`text-white ${
                  disabled || !params.denda
                    ? "bg bg-gray-300"
                    : "bg-blue-700 hover:bg-blue-800"
                } focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800`}
                disabled={disabled || !params.denda ? true : false}
              >
                {update ? "Update" : "Save"}
              </button>
              <button
                onClick={() => setIsOpen("")}
                className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-600"
              >
                Close
              </button>
            </div>
          </form>
        </Modal>
        <Modal isOpen={isOpen === "success"} width={"w-96"}>
          <div className="p-6 text-center">
            <div className="flex flex-row justify-center p-4">
              <img src="assets/icon/icons-success.svg" />
            </div>
            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              {isModalSuccess === "delete"
                ? "Data Berhasil Dihapus"
                : isModalSuccess === "edit"
                ? "Data Berhasil Diubah"
                : "Data Berhasil Disimpan"}
            </h3>
            <button
              data-modal-hide="popup-modal"
              type="button"
              className="text-white bg-green-500 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center mr-2"
              onClick={() => handleClose()}
            >
              Mengerti
            </button>
          </div>
        </Modal>
        <Modal isOpen={isOpen === "delete"} width={"w-96"}>
          <div className="flex justify-end p-2">
            <button
              type="button"
              className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-700 dark:hover:text-white"
              data-modal-toggle="delete-user-modal"
              onClick={() => setIsOpen("")}
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  filerule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
          <div className="p-6 pt-0 text-center">
            <svg
              className="w-16 h-16 mx-auto text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <h3 className="mt-5 mb-6 text-lg text-gray-500 dark:text-gray-400">
              Apakah anda yakin menghapus data ini?
            </h3>
            <button
              className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-base inline-flex items-center px-3 py-2.5 text-center mr-2 dark:focus:ring-red-800"
              onClick={() => handleDelete()}
            >
              Yakin
            </button>
            <button
              className="text-gray-900 bg-white hover:bg-gray-100 focus:ring-4 focus:ring-primary-300 border border-gray-200 font-medium inline-flex items-center rounded-lg text-base px-3 py-2.5 text-center dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-gray-700"
              data-modal-toggle="delete-user-modal"
              onClick={() => setIsOpen("")}
            >
              Tidak
            </button>
          </div>
        </Modal>
      </>
    );
  };

  const tableHeader = [
    { name: "Nama" },
    { name: "Nomor KTP" },
    { name: "Nomor Telepon" },
    { name: "Id Peminjaman" },
    { name: "Plat Nomor" },
    { name: "Tipe Kendaraan" },
    { name: "Tanggal Kembali" },
    { name: "Tanggal Dikembalikan" },
    { name: "Denda" },
    { name: "" },
  ];

  return (
    <>
      {renderModal()}
      <div className="w-full py-5">
        <h1 className="text-2xl font-semibold text-gray-900 pb-8">
          Data Pengembalian
        </h1>
        <div className="flex items-center ml-auto space-x-2 sm:space-x-3 justify-between">
          {/* <SearchBar handleSearch={(e) => handleSearch(e)} /> */}
          <div />
          <button
            type="button"
            data-modal-toggle="add-user-modal"
            className="inline-flex items-center justify-center w-1/2 px-3 py-2 text-sm font-medium text-center text-white rounded-lg bg bg-blue-700 hover:bg-blue-800 focus:ring-4  focus:ring-blue-300 sm:w-auto"
            onClick={() => {
              setIsOpen("addPengembalian");
              setParams("");
            }}
          >
            <svg
              className="w-5 h-5 mr-2 -ml-1"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                filerule="evenodd"
                d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                clipRule="evenodd"
              ></path>
            </svg>
            Buat Pengembalian
          </button>
        </div>
      </div>
      <div
        className={`relative overflow-x-auto ${
          !isLoading && "shadow-[0_0_10px_rgba(0,0,0,0.15)]"
        }`}
      >
        {isLoading ? (
          <CircularProgress />
        ) : (
          <>
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-200 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  {tableHeader.map((item, index) => {
                    return (
                      <>
                        <th scope="col" className="px-6 py-3" key={index}>
                          {item.name}
                        </th>
                      </>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {!isLoading &&
                  data.data.map((item, index) => {
                    const tanggalDikembalikan = new Date(
                      item.tanggalDikembalikan.seconds * 1000
                    );
                    const tanggalKembali = new Date(
                      item.tanggalKembali.seconds * 1000
                    );
                    return (
                      <>
                        <tr
                          key={index}
                          className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
                        >
                          <td className="px-6 py-4">{item.nama}</td>
                          <td className="px-6 py-4">{item.nomorKTP}</td>
                          <td className="px-6 py-4">{item.nomorTelepon}</td>
                          <td className="px-6 py-4">{item.idPeminjaman}</td>
                          <td className="px-6 py-4">{item.platNomor}</td>
                          <td className="px-6 py-4">{item.tipeKendaraan}</td>
                          <td className="px-6 py-4">
                            {format(tanggalKembali, "dd MMMM yyyy")}
                          </td>
                          <td className="px-6 py-4">
                            {format(tanggalDikembalikan, "dd MMMM yyyy")}
                          </td>
                          <td className="px-6 py-4">{item.denda}</td>
                          <td className="px-6 py-4">
                            <Link
                              type="button"
                              data-modal-toggle="edit-user-modal"
                              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white rounded-md bg-blue-700 hover:bg-primary-800 focus:ring-4 focus:blue-primary-300"
                              href={`/document/pengembalian/${item.id}`}
                              target="_blank"
                            >
                              <IconDownload className={"w-4 h-4"} />
                            </Link>
                          </td>
                          {/* <td className="px-6 py-4">
                            <div className="w-fit flex gap-2">
                              <button
                                type="button"
                                data-modal-toggle="edit-user-modal"
                                className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white rounded-md bg-blue-700 hover:bg-primary-800 focus:ring-4 focus:blue-primary-300"
                                onClick={() => handleActionEdit(item)}
                              >
                                <IconEdit className={"w-4 h-4"} />
                              </button>
                              <button
                                type="button"
                                data-modal-toggle="edit-user-modal"
                                className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white rounded-md bg-red-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
                                onClick={() => handleActionDelete(item)}
                              >
                                <IconDelete className={"w-4 h-4"} />
                              </button>
                            </div>
                          </td> */}
                        </tr>
                      </>
                    );
                  })}
              </tbody>
            </table>
          </>
        )}
      </div>
      {/* <nav
        aria-label="Page navigation example"
        className="w-full flex justify-center py-5"
      >
        <ul className="inline-flex -space-x-px text-sm">
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              Previous
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              1
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              2
            </a>
          </li>
          <li>
            <a
              href="#"
              aria-current="page"
              className="flex items-center justify-center px-3 h-8 text-blue-600 border border-gray-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white"
            >
              3
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              4
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              5
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              Next
            </a>
          </li>
        </ul>
      </nav> */}
    </>
  );
}

export default withProtected(Peminjaman);
