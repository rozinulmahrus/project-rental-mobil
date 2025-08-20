"use client";

import { useUser } from "@/context/User";
import withProtected from "../../hoc/withProtected";
import useSWR from "swr";

export function Dashboard() {
  const fetcher = (url) => fetch(url).then((res) => res.json());
  const { data, isLoading } = useSWR("/api/mobil", fetcher);
  const { data: dataPeminjaman, isLoading: isLoadingPeminjaman } = useSWR(
    "/api/peminjaman",
    fetcher
  );
  const jumlahDataMobil = data?.data.length;
  const jumlahDataPeminjaman = dataPeminjaman?.data.length;

  console.log(data?.data.length);

  return (
    <div className="p-8">
      {/* <h1 className="py-8 text-lg font-bold">Dashboard</h1> */}
      <h1 className="pb-8 text-xl font-bold leading-none tracking-tight text-gray-900 md:text-xl lg:text-2xl dark:text-white">
        Dashboard
      </h1>
      <div className="flex justify-between gap-6">
        <div className="w-full p-3 bg-slate-50 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
          <span className="flex justify-between">
            <h5 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              Jumlah Mobil
            </h5>
            <h5 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              {jumlahDataMobil}
            </h5>
          </span>
        </div>
        <div className="w-full p-3 bg-slate-50 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
          <span className="flex justify-between">
            <h5 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              Jumlah Transaksi
            </h5>
            <h5 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              {jumlahDataPeminjaman}
            </h5>
          </span>
        </div>
        <div className="w-full p-3 bg-slate-50 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
          <span className="flex justify-between">
            <h5 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white"></h5>
            <h5 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white"></h5>
          </span>
        </div>
        <div className="w-full p-3 bg-slate-50 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
          <span className="flex justify-between">
            <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white"></h5>
            <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white"></h5>
          </span>
        </div>
      </div>
    </div>
  );
}

export default withProtected(Dashboard);
