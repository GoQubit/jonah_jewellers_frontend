"use client"
import { GiDiamondRing } from "react-icons/gi"
import { FaRupeeSign } from "react-icons/fa"
import { AiFillGold } from "react-icons/ai"
import PageHero from "../ui/PageHero"

export function HeroSection() {
  return (
    <PageHero
      variant="wine"
      eyebrow="Jonah Seller"
      title="Invest in Gold & Become a"
      highlight="JONAH SELLER (मैं भी सुनार)"
      description="Start your gold investment journey with just ₹10,000. Enjoy fixed profits, secure investments, and the flexibility to withdraw cash or purchase gold at wholesale rates."
      chips={[
        { icon: <FaRupeeSign />, label: "Start with ₹10,000" },
        { icon: <AiFillGold />, label: "Wholesale gold rates" },
        { icon: <GiDiamondRing />, label: "Withdraw cash or buy gold" },
      ]}
      ctaLabel="Invest Now"
      ctaTarget="investment-form"
    />
  )
}
