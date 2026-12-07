import Image from "next/image"
import { LuCalendarCheck } from "react-icons/lu"
import { FaGift } from "react-icons/fa"
import { RiWallet3Line } from "react-icons/ri"
import PageHero from "../ui/PageHero"

export default function HeroSection() {
  return (
    <PageHero
      variant="wine"
      eyebrow="Monthly savings plan"
      title="JONAH Kitty"
      highlight="Investment Plan"
      description={<>Pay 11 instalments and enjoy 100% savings on the 12th month. ( हर महीने बचत, गहनों का सपना पूरा )</>}
      chips={[
        { icon: <span className="font-besley font-bold">11+1</span>, label: "Months plan" },
        { icon: <LuCalendarCheck />, label: "Pay monthly" },
        { icon: <FaGift />, label: "12th month on us" },
        { icon: <RiWallet3Line />, label: "Redeem for jewellery" },
      ]}
      ctaLabel="Choose your plan"
      ctaTarget="kitty-plans"
      aside={
        <div className="relative w-[200px] h-[200px] md:w-[320px] md:h-[320px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-200/40 to-gold-500/10 ring-1 ring-gold-300/30" />
          <div className="absolute inset-6 rounded-full bg-cream/95 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]" />
          <Image
            src="/images/bannerImgs/kitty-banner-img.png"
            alt="Kitty plan jewellery"
            width={320}
            height={320}
            className="relative object-contain w-full h-full p-8 md:p-10"
          />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-2xl bg-gradient-gold px-5 py-2 text-center shadow-[0_10px_24px_-10px_rgba(201,151,58,0.9)]">
            <span className="font-besley font-semibold text-2xl md:text-3xl text-wine">11+1</span>
          </div>
        </div>
      }
    />
  )
}
