"use client";

import { usePathname, useRouter } from "next/navigation";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoArrowBackOutline } from "react-icons/io5";
import { useState } from "react";
import { Sidebar } from "../layout/Sidebar";
import Link from "next/link";
import useIsAuth from "@/hooks/useIsAuth";
import { HiOutlineBars3 } from "react-icons/hi2";

interface PageHeaderProps {
  title: string;
  onMenuClick?: () => void;
}

export const CustomPageHeader = ({ title, onMenuClick }: PageHeaderProps) => {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const isAuth = useIsAuth()
  const pathname = usePathname()


  return (
    <header className=" w-full bg-cream/95 backdrop-blur border-b border-gold-200/70 flex items-center justify-between px-4 py-3 sticky top-0 z-30">
      <div className=" wrapper w-full flex items-center justify-between ">

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-3 text-ink font-semibold transition"
        >
          <span className="w-9 h-9 rounded-full bg-white shadow-soft grid place-items-center">
            <IoArrowBackOutline className="text-lg" />
          </span>
          <span className="font-besley text-lg">{title}</span>
        </button>

        {/* Menu / Sidebar Button */}
        {
          isAuth ?
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="w-9 h-9 rounded-full bg-white shadow-soft grid place-items-center transition"
            >
              <HiOutlineBars3 className="text-lg text-ink" />
            </button>
            : pathname !== '/login' ?
              <Link href={'/login'} className="text-brand font-semibold text-sm">
                Login
              </Link> : ''
        }

      </div>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </header>
  );
};

export default CustomPageHeader