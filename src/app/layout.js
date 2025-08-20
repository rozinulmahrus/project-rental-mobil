"use client";

import "./globals.css";
import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import Sidebar from "../components/Sidebar";
import Navbar from "@/components/Navbar";
import AuthStateChangeProvider from "@/context/Auth";
import { UserProvider } from "@/context/User";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const disableNav = ["/", "/login"];

  return (
    <html lang="en">
      <head>
        <title>Rent Car</title>
      </head>
      <body className={inter.className}>
        <UserProvider>
          <AuthStateChangeProvider>
            {!disableNav.includes(pathname) &&
            !pathname.startsWith("/document") ? (
              <>
                <Navbar />
                <Sidebar />
                <div className="p-4 sm:ml-64">
                  <div className="p-4 mt-14">{children}</div>
                </div>
              </>
            ) : (
              children
            )}
          </AuthStateChangeProvider>
        </UserProvider>
      </body>
    </html>
  );
}
