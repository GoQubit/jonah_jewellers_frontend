"use client"
import { Sidebar } from "@/components/layout/Sidebar"
import useIsAuth from "@/hooks/useIsAuth"
import Link from "next/link"
import { useState } from "react"
import { IoMdLock } from "react-icons/io"
import { MdOutlineKeyboardBackspace } from "react-icons/md"
import { RxHamburgerMenu } from "react-icons/rx"

export function CartHeader() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const isAuth = useIsAuth()
  console.log("isAuth", isAuth);


  return (
    <header className="bg-cream border-b border-gold-200/70 px-4 py-4 ">
      <div className="wrapper flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-ink transition-colors">
          <MdOutlineKeyboardBackspace size={20} />
          <span>Continue Shopping</span>
        </Link>

        {
          isAuth ?
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="w-9 h-9 grid place-items-center rounded-full bg-white shadow-soft transition"
            >
              <RxHamburgerMenu className="text-xl text-ink" />
            </button>
            :
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <Link href="/login?redirect=cart" className="hover:text-ink transition-colors">
                Login
              </Link>
              {/* <span>|</span>
              <div className="flex items-center gap-1">
                <IoMdLock className="w-4 h-4" />
                <span>100% Secure</span>
              </div> */}
            </div>
        }
      </div>
      {
        isAuth &&
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      }
    </header>
  )
}
