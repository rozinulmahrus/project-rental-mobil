import IconDashboard from "@/components/icon/IconDashboard";
import IconDatabase from "@/components/icon/IconDatabase";
import IconReceipt from "@/components/icon/IconReceipt";
import IconUndo from "@/components/icon/IconUndo";

const menu = [
  {
    path: "/dashboard",
    icon: IconDashboard,
    name: "Dashboard",
    key: "dashboard",
    release: true,
    child: [],
  },
  {
    path: "#",
    icon: IconDatabase,
    name: "Master",
    key: "master",
    release: true,
    child: [
      { name: "Data Mobil", path: "/mobil", release: true },
      { name: "Data Peminjam", path: "/peminjam", release: true },
      // { name: "Data User", path: "/user", release: true },
    ],
  },
  {
    path: "/peminjaman",
    icon: IconReceipt,
    name: "Peminjaman",
    key: "Peminjaman",
    release: true,
    child: [],
  },
  {
    path: "/pengembalian",
    icon: IconUndo,
    name: "Pengembalian",
    key: "Pengembalian",
    release: true,
    child: [],
  },
];
export default menu;
