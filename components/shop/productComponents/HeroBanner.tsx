import Link from "next/link"
import { BsPatchCheckFill } from "react-icons/bs"
import { HiOutlineLockClosed } from "react-icons/hi2"
import { RiWallet3Line } from "react-icons/ri"

const perks = [
  { icon: BsPatchCheckFill, text: "BIS Hallmarked gold" },
  { icon: HiOutlineLockClosed, text: "Secure payments via Razorpay" },
  { icon: RiWallet3Line, text: "Save monthly with Kitty Plans", href: "/kitty-plan" },
]

export default function HeroBanner() {
  return (
    <div className="wrapper mt-3 md:mt-6">
      <div className="relative overflow-hidden rounded-3xl shadow-card ring-1 ring-gold-100">
        <img src="/images/bannerImgs/shop_page_banner_mobile.png" alt="Shop jewellery" className="block md:hidden w-full" />
        <img src="/images/bannerImgs/shop_page_banner.png" alt="Shop jewellery" className="hidden md:block w-full" />
      </div>

      {/* Trust strip */}
      <div className="mt-4 flex gap-2 md:gap-3 overflow-x-auto no-scrollbar md:justify-center">
        {perks.map(({ icon: Icon, text, href }) => {
          const inner = (
            <>
              <span className="w-7 h-7 rounded-full bg-gold-100 grid place-items-center text-brand">
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs md:text-sm font-semibold text-ink whitespace-nowrap">{text}</span>
            </>
          )
          const cls = "flex items-center gap-2 shrink-0 rounded-full bg-white border border-gold-100 pl-1.5 pr-4 py-1.5 shadow-soft"
          return href ? (
            <Link key={text} href={href} className={`${cls} hover:border-gold-300 transition-colors`}>{inner}</Link>
          ) : (
            <div key={text} className={cls}>{inner}</div>
          )
        })}
      </div>
    </div>
  )
}
