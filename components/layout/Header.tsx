"use client";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineSearch } from "react-icons/ai";
import { AiFillGold } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { IoArrowBackOutline } from "react-icons/io5";
import { PiShoppingCartSimple } from "react-icons/pi";
import { HiOutlineUser } from "react-icons/hi2";
import { useEffect, useState } from "react";
import useIsNativePlatform from "@/hooks/useIsNativePlatform";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useCookies } from "react-cookie";

import ProductSearch from "../productSearch/ProductSearch";
import { Sidebar } from "./Sidebar";
import { RootState } from "@/redux/store";
import { getMaterialPriceApi } from "@/lib/api/material/materialApis";
import { setMaterials } from "@/redux/Features/materialSlice/materialSlice";
import { Avatar, AvatarFallback } from "../ui/Avatar";
import { HiOutlineBars3 } from "react-icons/hi2";

const Header = () => {
  const { items } = useSelector((state: RootState) => state.cart);
  const user = useSelector((state: RootState) => state.user);
  const gold = useSelector((state: RootState) => state.materials.gold);
  const dispatch = useDispatch();
  const router = useRouter();

  const [cookie] = useCookies(["authToken"]);
  const isAuth = cookie.authToken;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const isNativeApp = useIsNativePlatform();
  const [canGoBack, setCanGoBack] = useState(false);

  useEffect(() => {
    setCanGoBack(window.history.length > 1);
  }, []);

  const nameInitials = user.firstName && user.lastName ? `${user.firstName.charAt(0).toLocaleUpperCase()}${user.lastName.charAt(0).toLocaleUpperCase()}` : "NA"

  useEffect(() => {
    (async () => {
      try {
        const res = await getMaterialPriceApi();
        if (res?.status === 200 && res?.data?.results) {
          dispatch(setMaterials(res.data.results));
        }
        // else: backend didn't return a price right now (down/cold-starting/
        // timed out) - just keep whatever price is already in the store
        // (or the slice's own default) instead of crashing the header.
      } catch (error) {
        console.error("[Header] failed to load material prices:", error);
      }
    })();
  }, [dispatch]);


  let total_item = 0;
  for (const item of items) {
    total_item += item.quantity;
  }

  return (
    <header
      className="w-full fixed top-0 left-0 z-50 bg-cream/95 backdrop-blur border-b border-gold-200/70"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      {/* Top section */}
      <div className="w-full h-[80px] px-0 md:px-4">
        <div className="wrapper flex items-center h-full justify-between gap-4">
          <div className="flex items-center gap-2">
            {/* Back button - only inside the native app (Android/iOS shell),
                matching the back-button expectation of a mobile app. Hidden
                when there's nothing to go back to. */}
            {isNativeApp && canGoBack && (
              <button
                onClick={() => router.back()}
                aria-label="Go back"
                className="w-9 h-9 -ml-1 grid place-items-center rounded-full bg-white shadow-soft text-ink hover:text-brand shrink-0"
              >
                <IoArrowBackOutline className="w-5 h-5" />
              </button>
            )}

            {/* Logo - always visible */}
            <Link href={"/"}>
              <Image src={"/images/logo2.png"} alt="logo" width={100} height={80} />
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 mx-4 items-center justify-center">
            <ProductSearch />
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-2.5 md:gap-3 flex-shrink-0">
            {/* Today’s Price */}
            <div className="flex text-[11px] font-semibold font-nunito items-center gap-1.5 py-1.5 px-3 rounded-full bg-gradient-wine text-gold-300 shadow-soft">
              {/* <span className="w-2 h-2 rounded-full bg-red-600"></span> */}
              <AiFillGold className="text-gold-300 w-4 h-4 " />
              <span className="hidden sm:block text-white/80">Today&apos;s Gold:</span>
              <span>₹ {gold?.price ?? "--"}/10gm</span>
            </div>

            {/* Search icon for mobile */}
            <button
              className="md:hidden w-9 h-9 grid place-items-center rounded-full bg-white shadow-soft"
              onClick={() => setShowSearchBar((prev) => !prev)}
            >
              <AiOutlineSearch className="w-5 h-5 text-ink hover:text-brand " />
            </button>

            {/* Cart */}
            <Link href={"/cart"}>
              <div className="relative w-9 h-9 grid place-items-center rounded-full bg-white shadow-soft">
                <PiShoppingCartSimple className="w-5 h-5 text-ink hover:text-brand" />
                <span className="absolute -top-1 -right-1 bg-wine-light text-white text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                  {total_item}
                </span>
              </div>
            </Link>

            {/* User */}
            <div
              className="w-9 h-9 grid place-items-center rounded-full bg-white shadow-soft cursor-pointer"
              onClick={() => {
                if (isAuth) {
                  setIsSidebarOpen(true);
                } else {
                  router.push("/login");
                }
              }}
            >
              {
                isAuth ? (
                  <HiOutlineBars3 className="w-5 h-5 text-ink" />
                ) : (
                  <HiOutlineUser className="w-5 h-5 text-ink hover:text-brand" />
                )
              }
            </div>

          </div>
        </div>
      </div>


      {/* Floating Searchbar for Mobile */}
      {showSearchBar && (
        <div
          className="absolute left-0 w-full bg-cream/95 shadow-md drop-shadow-xl z-50 p-3 pr-0 md:hidden flex items-center"
          style={{ top: "calc(80px + env(safe-area-inset-top))" }}
        >
          <ProductSearch />
          <button
            className="md:hidden p-2 rounded-full hover:bg-gray-100 text-grayDark hover:text-brand  "
            onClick={() => setShowSearchBar(false)}
          >
            <IoClose className="w-5 h-5 " />
          </button>
        </div>
      )}

      {/* Sidebar */}
      {isAuth && <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />}
    </header>
  );
};

export default Header;
