"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCookies } from "react-cookie";
import { HiOutlineHome, HiOutlineShoppingBag, HiOutlineUser } from "react-icons/hi2";
import { RiWallet3Line } from "react-icons/ri";
import { AiOutlineGold } from "react-icons/ai";

// Mobile bottom navigation (Jonah Jewels wine + gold design).
const BottomNav = () => {
  const pathname = usePathname();
  const [cookie] = useCookies(["authToken"]);
  const isAuth = !!cookie.authToken;

  const items = [
    { label: "Home", href: "/", icon: HiOutlineHome, match: (p: string) => p === "/" },
    { label: "Shop", href: "/shop/jewellery", icon: HiOutlineShoppingBag, match: (p: string) => p.startsWith("/shop") },
    {
      label: "Kitty",
      href: isAuth ? "/kitty-dashboard" : "/kitty-plan",
      icon: RiWallet3Line,
      match: (p: string) => p.startsWith("/kitty") || p.startsWith("/start-kitty"),
    },
    {
      label: "Gold",
      href: isAuth ? "/gold-wallet" : "/buy-gold",
      icon: AiOutlineGold,
      match: (p: string) => p.startsWith("/gold-wallet") || p.startsWith("/buy-gold"),
    },
    {
      label: "Profile",
      href: isAuth ? "/profile" : "/login",
      icon: HiOutlineUser,
      match: (p: string) => p.startsWith("/profile") || p.startsWith("/orders"),
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur shadow-[0_-2px_12px_rgba(0,0,0,0.06)] border-t border-gold-100"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="flex justify-around items-center h-16">
        {items.map(({ label, href, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={label}>
              <Link
                href={href}
                className={`flex flex-col items-center gap-1 px-3 py-1 text-[10px] ${active ? "text-brand font-semibold" : "text-muted-foreground font-medium"}`}
              >
                <span className={`grid place-items-center rounded-full transition ${active ? "bg-gold-100 w-10 h-7" : "w-10 h-7"}`}>
                  <Icon className="w-5 h-5" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomNav;
