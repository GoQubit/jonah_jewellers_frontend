"use client"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import { AiFillGold } from "react-icons/ai"
import { HiOutlineLockClosed } from "react-icons/hi2"
import { MdStorefront } from "react-icons/md"
import PageHero from "../ui/PageHero"

export function BuyGoldHeroSection() {
  const gold = useSelector((state: RootState) => state.materials.gold)
  return (
    <PageHero
      variant="gold"
      eyebrow="Digital gold"
      title="Buy Pure Gold, Anytime"
      highlight="Save it for the Big Day"
      description="Buy 24K pure gold today at today's rate and keep it safely in your Jonah Jewels wallet. Collect it anytime from our store — perfect for weddings, festivals, and every occasion worth celebrating."
      chips={[
        { icon: <AiFillGold />, label: <>Today: ₹{gold?.price ?? "--"}/10g</> },
        { icon: <HiOutlineLockClosed />, label: "Start from ₹100" },
        { icon: <MdStorefront />, label: "Collect at our store" },
      ]}
      ctaLabel="Buy Gold Now"
      ctaTarget="buy-gold-form"
    />
  )
}
