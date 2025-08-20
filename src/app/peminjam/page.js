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
import { Timestamp } from "@firebase/firestore";

export function Peminjam() {
  const [isOpen, setIsOpen] = useState("");
  const [params, setParams] = useState([]);
  const [isModalSuccess, setIsModalSuccess] = useState("");
  const [update, setUpdate] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [isLoadingSubmit, setIsLoadingSubmit] = useState(false);

  const searchParams = useSearchParams();
  const searchUrl = searchParams.getAll("search");

  const fetcher = (url) => fetch(url).then((res) => res.json());
  const { data, isLoading, mutate } = useSWR(
    "/api/peminjam?search=" + searchUrl[0] + "&filter=" + searchUrl[1],
    fetcher
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tanggal_lahir_timestamp = Timestamp.fromDate(
      new Date(e.target.tanggal_lahir.value)
    );

    const response = await fetch("/api/peminjam", {
      method: "POST",
      body: JSON.stringify({
        nama: e.target.nama.value,
        jenisKelamin: e.target.jenis_kelamin.value,
        tempatLahir: e.target.tempat_lahir.value,
        tanggalLahir: tanggal_lahir_timestamp,
        alamat: e.target.alamat.value,
        nomorTelepon: e.target.nomor_telepon.value,
        nomorKTP: e.target.nomor_ktp.value,
      }),
    });
    {
      if (response.status === 200) {
        setIsOpen("success");
        setParams([]);
        setIsModalSuccess("add");
        setIsLoadingSubmit(false);
      }
    }
  };

  const handleActionEdit = (param) => {
    const tanggalLahir = format(
      new Date(param?.tanggalLahir.seconds * 1000),
      "yyyy-MM-dd"
    );
    setUpdate(true);
    setIsOpen("edit");
    setParams({
      ...param,
      tanggalLahir: tanggalLahir,
    });
  };

  const handleSubmitUpdate = async (e) => {
    e.preventDefault();
    const tanggal_lahir_timestamp = Timestamp.fromDate(
      new Date(e.target.tanggal_lahir.value)
    );
    setIsLoadingSubmit(true);
    const response = await fetch(`/api/peminjam/${params.id}`, {
      method: "PUT",
      body: JSON.stringify({
        nama: e.target.nama.value,
        jenisKelamin: e.target.jenis_kelamin.value,
        tempatLahir: e.target.tempat_lahir.value,
        tanggalLahir: tanggal_lahir_timestamp,
        alamat: e.target.alamat.value,
        nomorTelepon: e.target.nomor_telepon.value,
        nomorKTP: e.target.nomor_ktp.value,
      }),
    });
    {
      if (response.status === 200) {
        setIsOpen("success");
        setParams([]);
        setIsModalSuccess("edit");
        setIsLoadingSubmit(false);
      }
    }
  };

  console.log(isLoadingSubmit);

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

  const handleSearch = (e) => {};

  const renderModal = () => {
    return (
      <>
        <Modal isOpen={isOpen === "addCustomer" || isOpen === "edit"}>
          <form
            className="relative bg-white rounded-lg shadow dark:bg-gray-700"
            onSubmit={(e) => {
              update ? handleSubmitUpdate(e) : handleSubmit(e);
            }}
          >
            <div className="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {isOpen === "addCustomer"
                  ? "Tambah Data Penyewa"
                  : "Ubah Data Penyewa"}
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
                    Nama
                  </label>
                  <input
                    type="text"
                    name="nama"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Masukkan nama..."
                    required="required"
                    value={params.nama}
                    onChange={(e) =>
                      setParams({ ...params, nama: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Jenis Kelamin
                  </label>
                  <div className="flex">
                    <div className="flex items-center mr-4">
                      <input
                        type="radio"
                        name="jenis_kelamin"
                        value="L"
                        checked={params.jenisKelamin === "L"}
                        onChange={(e) =>
                          setParams({ ...params, jenisKelamin: e.target.value })
                        }
                      />
                      <label className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        Laki - Laki
                      </label>
                    </div>
                    <div className="flex items-center mr-4">
                      <input
                        type="radio"
                        name="jenis_kelamin"
                        value="P"
                        checked={params.jenisKelamin === "P"}
                        onChange={(e) =>
                          setParams({ ...params, jenisKelamin: e.target.value })
                        }
                      />
                      <label className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        Perempuan
                      </label>
                    </div>
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    name="tempat_lahir"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Masukkan tempat lahir..."
                    required="required"
                    value={params.tempatLahir}
                    onChange={(e) =>
                      setParams({ ...params, tempatLahir: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    name="tanggal_lahir"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="1500CC"
                    required="required"
                    value={params.tanggalLahir}
                    onChange={(e) =>
                      setParams({ ...params, tanggalLahir: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Alamat
                  </label>
                  <textarea
                    name="alamat"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Masukkan alamat..."
                    required="required"
                    value={params.alamat}
                    onChange={(e) =>
                      setParams({ ...params, alamat: e.target.value })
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
                    placeholder="Masukkan nomor telepon..."
                    required="required"
                    value={params.nomorTelepon}
                    onChange={(e) =>
                      setParams({ ...params, nomorTelepon: e.target.value })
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
                    placeholder="Masukkan nomor KTP..."
                    required="required"
                    value={params.nomorKTP}
                    onChange={(e) =>
                      setParams({ ...params, nomorKTP: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center p-6 space-x-2 border-t border-gray-200 rounded-b dark:border-gray-600">
              <button
                type="submit"
                // className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                className={`text-white ${
                  isLoadingSubmit
                    ? "bg bg-gray-300"
                    : "bg-blue-700 hover:bg-blue-800"
                } focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800`}
                disabled={isLoadingSubmit}
              >
                {isLoadingSubmit ? "Loading..." : update ? "Update" : "Save"}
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
                : isModalSuccess === "add"
                ? "Data Berhasil Disimpan"
                : ""}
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
    { name: "Jenis Kelamin" },
    { name: "Nomor Telepon" },
    { name: "Alamat" },
    { name: "Tempat Lahir" },
    { name: "Tanggal Lahir" },
    { name: "Nomor KTP" },
    { name: "Action" },
  ];

  return (
    <>
      {renderModal()}
      <div className="w-full py-5">
        <h1 className="text-2xl font-semibold text-gray-900 pb-8">
          Data Peminjam
        </h1>
        <div className="flex items-center ml-auto space-x-2 sm:space-x-3 justify-between">
          {/* <SearchBar handleSearch={(e) => handleSearch(e)} /> */}
          <div />
          <button
            type="button"
            data-modal-toggle="add-user-modal"
            className="inline-flex items-center justify-center w-1/2 px-3 py-2 text-sm font-medium text-center text-white rounded-lg bg bg-blue-700 hover:bg-blue-800 focus:ring-4  focus:ring-blue-300 sm:w-auto"
            onClick={() => {
              setIsOpen("addCustomer");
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
            Tambah Data Peminjam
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
            {" "}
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
                    const date = new Date(item.tanggalLahir.seconds * 1000);
                    return (
                      <>
                        <tr
                          key={index}
                          className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
                        >
                          <td className="px-6 py-4">{item.nama}</td>
                          <td className="px-6 py-4">
                            {item.jenisKelamin == "L"
                              ? "Laki-laki"
                              : "Perempuan"}
                          </td>
                          <td className="px-6 py-4">{item.nomorTelepon}</td>
                          <td className="px-6 py-4">{item.alamat}</td>
                          <td className="px-6 py-4">{item.tempatLahir}</td>
                          <td className="px-6 py-4">
                            {format(date, "dd MMMM yyyy")}
                          </td>
                          <td className="px-6 py-4">{item.nomorKTP}</td>
                          <td className="px-6 py-4">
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
                          </td>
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

export default withProtected(Peminjam);
