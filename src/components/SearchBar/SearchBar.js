import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBar({ handleSearch }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchUrl = searchParams.getAll("search");

  const [filter, setFilter] = useState({
    search: searchUrl[0],
    filter: searchUrl[1],
  });
  return (
    <form>
      <div className="flex">
        <label
          for="search-dropdown"
          className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
        >
          Your Email
        </label>
        <select
          className="flex-shrink-0 z-10 inline-flex py-2.5 px-4 text-sm font-medium text-gray-900 bg-gray-100 border border-gray-300 rounded-l-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100"
          name="search"
          onChange={(e) => setFilter({ ...filter, filter: e.target.value })}
          value={filter.filter}
        >
          <option selected defaultValue="merek">
            Merek
          </option>
          <option value="harga">Harga Sewa</option>
          <option value="tipeKendaraan">Model</option>
          <option value="kapasitasMesin">Kapasitas Mesin</option>
          <option value="platNomor">Plat Nomor</option>
          <option value="status">Ketersediaan</option>
          <option value="tahunPembuatan">Tahun Pembuatan</option>
          <option value="jenisKendaraan">Jenis Kendaraan</option>
        </select>
        <div className="relative w-full">
          <input
            type="search"
            id="search-dropdown"
            className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-r-lg border-l-gray-50 border-l-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-l-gray-700  dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:border-blue-500"
            placeholder="Search..."
            onChange={(e) => setFilter({ ...filter, search: e.target.value })}
            value={filter.search}
          />
          <button
            type="button"
            className="absolute top-0 right-0 p-2.5 text-sm font-medium h-full text-white bg-blue-700 rounded-r-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            onClick={() =>
              filter.length !== 0 &&
              router.push(`?search=${filter.search}&search=${filter.filter}`)
            }
          >
            <svg
              className="w-4 h-4"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
            <span className="sr-only">Search</span>
          </button>
        </div>
      </div>
    </form>
  );
}
