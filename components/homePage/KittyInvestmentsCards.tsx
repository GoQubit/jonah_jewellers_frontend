"use client";
import React from "react";
import { GiDiamondRing } from "react-icons/gi";
import { AiFillGold } from "react-icons/ai";
import { HiArrowRight } from "react-icons/hi2";
import { useRouter } from "next/navigation";

const KittyInvestmentsCards = () => {
  const router = useRouter();

  return (
    <div className="wrapper overflow-x-visible">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full max-w-full">
        {/* Kitty Plan Card */}
        <div className="jj-hero-wine p-5 md:p-6 flex flex-col justify-between min-h-[260px]">
          <div className="absolute -right-16 -top-16 w-56 h-56 mandala-bg opacity-20 pointer-events-none" />
          <div className="relative flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-white/10 grid place-items-center text-gold-300">
                <GiDiamondRing size={24} />
              </span>
              <span className="jj-eyebrow text-gold-300">Monthly savings</span>
            </div>
            <h2 className="font-besley font-semibold text-xl md:text-2xl leading-snug !text-white">
              Jewellery Kitty Plan
              <span className="block text-sm font-medium text-white/70 mt-1">
                ( हर महीने बचत, गहनों का सपना पूरा )
              </span>
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <div className="text-4xl font-besley font-semibold text-gold-300 whitespace-nowrap">11+1</div>
              <div className="text-white/80 text-sm leading-snug">
                Pay 11 instalments and enjoy
                <br />
                100% savings on the 12th month
              </div>
            </div>
          </div>
          <button
            className="relative mt-5 self-start flex items-center gap-2 bg-gold-300 text-wine font-semibold text-sm rounded-full px-5 py-2.5"
            onClick={() => router.push("/kitty-plan")}
          >
            See Kitty Plans <HiArrowRight />
          </button>
        </div>

        {/* Buy Pure Gold Card */}
        <div className="jj-hero-gold p-5 md:p-6 flex flex-col justify-between min-h-[260px]">
          <div className="absolute -right-10 -bottom-14 w-44 h-44 rounded-full bg-white/20 pointer-events-none" />
          <div className="relative flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-white/30 grid place-items-center text-wine">
                <AiFillGold size={24} />
              </span>
              <span className="jj-eyebrow text-wine/80">Digital gold</span>
            </div>
            <h2 className="font-besley font-semibold text-xl md:text-2xl leading-snug !text-ink">
              Buy Pure Gold
              <span className="block text-sm font-medium text-ink/70 mt-1">
                ( ₹100 से सोने का सिक्का पाएं )
              </span>
            </h2>
            <p className="text-ink/80 text-sm leading-relaxed">
              Buy pure gold anytime and keep it safe in your wallet. Redeem it for jewellery at our store whenever you&apos;re ready.
            </p>
          </div>
          <button
            className="relative mt-5 self-start flex items-center gap-2 bg-wine text-white font-semibold text-sm rounded-full px-5 py-2.5"
            onClick={() => router.push("/buy-gold")}
          >
            Buy Gold Now <HiArrowRight />
          </button>
        </div>

        {/* Jonah Seller Card */}
        <div className="jj-card p-5 md:p-6 flex flex-col justify-between min-h-[260px] relative overflow-hidden border border-gold-200">
          <div className="absolute -right-16 -top-16 w-56 h-56 mandala-bg opacity-40 pointer-events-none" />
          <div className="relative flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-gold-100 grid place-items-center text-brand">
                <GiDiamondRing size={24} />
              </span>
              <span className="jj-eyebrow text-brand">For 100% value</span>
            </div>
            <h2 className="font-besley font-semibold text-xl md:text-2xl leading-snug !text-wine">
              Become Jonah Seller
              <span className="block text-sm font-medium text-muted-foreground mt-1">( मैं भी सुनार )</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Secure your future with our Gold Investment Plan: simple, transparent, and backed by real gold at wholesale rates.
            </p>
          </div>
          <button
            className="relative mt-5 self-start jj-btn !py-2.5 !rounded-full text-sm flex items-center gap-2"
            onClick={() => router.push("/invest-in-gold")}
          >
            Jonah Seller <HiArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default KittyInvestmentsCards;
