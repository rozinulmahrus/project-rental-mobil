"use client";

import { useRef } from "react";
import withProtected from "@/hoc/withProtected";
import useSWR from "swr";
import { format } from "date-fns";
import { usePathname } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import { jsPDF } from "jspdf";
import { is } from "date-fns/locale";
import CircularProgress from "@/components/CircularProgress";
import { handleFormatCurrency } from "@/utils/common";
import { DocumentPengembalian } from "../../pengembalian/[slug]/page";

export function DocumentPenyewaan() {
  const pathname = usePathname();
  const id = pathname.split("/").pop();
  let printArea = useRef(null);

  const fetcher = (url) => fetch(url).then((res) => res.json());
  const { data, isLoading, mutate } = useSWR(
    "/api/peminjaman?filter=documentId&search=" + id,
    fetcher
  );
  // const { data: dataPeminjaman, isLoading: isLoadingPeminjaman } = useSWR(
  //   "/api/peminjaman?filter=documentId&search=" + data?.data?.idPeminjaman,
  //   fetcher
  // );
  const { data: dataPeminjam, isLoading: isLoadingPeminjam } = useSWR(
    "/api/peminjam?filter=nomorKTP&search=" + data?.data?.nomorKTP,
    fetcher
  );
  const { data: dataMobil, isLoading: isLoadingMobil } = useSWR(
    "/api/mobil?filter=platNomor&search=" + data?.data?.platNomor,
    fetcher
  );

  console.log(dataPeminjam?.data[0]);
  console.log(dataMobil);
  // console.log(dataPeminjaman);
  const getPageMargins = () => {
    return `@page { margin: 24px !important; }`;
  };

  const download = useReactToPrint({
    onPrintError: (error) => console.log(error),
    content: () => printArea.current,
  });

  // const tanggalPinjam = new Date(
  //   dataPeminjaman?.data.tanggalPinjam.seconds * 1000
  // );
  const tanggalTransaksi = new Date(data?.data.tanggalTransaksi.seconds * 1000);
  const tanggalPinjam = new Date(data?.data.tanggalPinjam.seconds * 1000);
  const tanggalKembali = new Date(data?.data.tanggalKembali.seconds * 1000);
  const detailPeminjam = dataPeminjam?.data[0];
  const detailMobil = dataMobil?.data[0];

  return (
    <>
      {isLoading ? (
        <div className="h-screen flex justify-center items-center">
          <CircularProgress />
        </div>
      ) : (
        <div className="w-full justify-center text-paletteText-primary">
          <div className="flex justify-between whitespace-nowrap bg-white py-2 items-center w-full px-6 lg:w-4/6 mx-auto">
            <button
              className={`whitespace-nowrap py-2 px-3 border rounded ${
                data !== undefined
                  ? "text-[#F9FAFA] bg-[#009EA9]"
                  : "bg-inactive text-paletteText-inactive"
              } text-sm font-medium`}
              onClick={() => download()}
              disabled={data === undefined}
            >
              <div className="flex space-x-[8px] items-center">
                <p>{data === undefined ? "Memuat..." : "Print"}</p>
              </div>
            </button>
          </div>
          <div className="border-b lg:w-4/6 mx-auto"></div>
          <div
            ref={printArea}
            className="w-full px-3 lg:w-4/6 mx-auto"
            id="element-to-download-as-pdf"
          >
            <style>{getPageMargins()}</style>
            <div className="w-full py-3 px-3 ">
              <div className="flex justify-center w-full pb-4">
                <div className="flex flex-col items-center gap-2">
                  <h1 className="font-bold text-3xl">
                    {"King's Rental Mobil"}
                  </h1>
                  <h3 className="font-bold text-xl">
                    Bukti Kwitansi Peminjaman
                  </h3>
                </div>
                {/* <div className="border-2">
                </div> */}
              </div>
              <hr className="w-full border-2 border-black" />
              <div className="flex w-full mb-6 pt-4 gap-4">
                <div className="w-full">
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Id Peminjaman</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">{id ?? "-"}</p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2 min-w-[135px]">
                      <p>Nama Peminjam</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">{detailPeminjam?.nama ?? "-"}</p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Nomor KTP</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">
                        {detailPeminjam?.nomorKTP ?? "-"}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Nomor Telepon</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">
                        {detailPeminjam?.nomorTelepon ?? "-"}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Alamat</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">
                        {detailPeminjam?.alamat ?? "-"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Tanggal Pinjam</p>
                    </div>
                    <div className="flex">
                      <p className="px-4">{": "}</p>
                      <p className="font-bold">
                        {format(tanggalPinjam, "dd MMMM yyyy") ?? "-"}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Tanggal Kembali</p>
                    </div>
                    <div className="flex">
                      <p className="px-4">{": "}</p>
                      <p className="font-bold">
                        {format(tanggalKembali, "dd MMMM yyyy") ?? "-"}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Tanggal Transaksi</p>
                    </div>
                    <div className="flex">
                      <p className="px-4">{": "}</p>
                      <p className="font-bold">
                        {format(tanggalKembali, "dd MMMM yyyy") ?? "-"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex w-full mb-6 pt-4 gap-4">
                <div className="w-full">
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Plat Nomor</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">
                        {detailMobil?.platNomor ?? "-"}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Merek</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">{detailMobil?.merek ?? "-"}</p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2 min-w-[135px]">
                      <p>Tipe Mobil</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">
                        {detailMobil?.tipeKendaraan ?? "-"}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Jenis Mobil</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">
                        {detailMobil?.jenisKendaraan ?? "-"}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p>Harga Sewa</p>
                    </div>
                    <div className="flex">
                      <p className="px-2">{": "}</p>
                      <p className="font-bold">
                        {`Rp ${handleFormatCurrency(detailMobil?.harga)}` ??
                          "-"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="w-full flex text-sm">
                    <div className="w-2/12 min-w-[135px]">
                      <p className="font-bold text-lg">Total Harga</p>
                    </div>
                    <div className="flex">
                      <p className="px-4">{": "}</p>
                      <p className="font-bold text-lg">
                        {`Rp ${handleFormatCurrency(data?.data.hargaSewa)}` ??
                          "-"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default withProtected(DocumentPenyewaan);
