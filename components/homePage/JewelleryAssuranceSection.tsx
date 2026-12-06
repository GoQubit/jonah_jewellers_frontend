import React from 'react'
import { BiSearchAlt } from 'react-icons/bi';
import { BsFillPatchCheckFill } from "react-icons/bs";
import { GiBigDiamondRing } from 'react-icons/gi';
import { MdDiamond } from "react-icons/md";

const assuranceData = [
  { title: "BIS Hallmarked", subtitle: "Gold Jewellery", icon: <BsFillPatchCheckFill /> },
  { title: "IGI Certified", subtitle: "Diamond Jewellery", icon: <MdDiamond /> },
  { title: "100%", subtitle: "Transparency", icon: <BiSearchAlt /> },
  { title: "A world", subtitle: "of designs", icon: <GiBigDiamondRing /> },
]

// Decorative corner ornament (gold line-art), drawn in SVG so it stays crisp.
const Corner = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 80 80" className={`absolute w-14 h-14 md:w-20 md:h-20 text-gold-300/70 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M4 40 V12 a8 8 0 0 1 8 -8 H40" />
    <path d="M12 40 V20 a8 8 0 0 1 8 -8 H40" opacity=".6" />
    <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    <path d="M48 4 l4 4 -4 4 -4 -4 z M4 48 l4 4 -4 4 -4 -4 z" fill="currentColor" stroke="none" />
  </svg>
)

const JewelleryAssuranceSection = () => {
  return (
    <section className="wrapper md:w-full mb-12 md:mb-16">
      <div className="jj-hero-wine relative px-5 py-12 md:px-14 md:py-16 shadow-[0_20px_50px_rgba(58,11,22,0.25)]">
        {/* mandala glow */}
        <div className="absolute -right-24 -top-24 w-80 h-80 mandala-bg opacity-[0.12] pointer-events-none" />
        <div className="absolute -left-24 -bottom-28 w-80 h-80 mandala-bg opacity-[0.10] pointer-events-none" />
        <div className="absolute inset-3 md:inset-4 rounded-[20px] border border-gold-300/25 pointer-events-none" />
        <Corner className="top-5 left-5 md:top-6 md:left-6" />
        <Corner className="top-5 right-5 md:top-6 md:right-6 -scale-x-100" />
        <Corner className="bottom-5 left-5 md:bottom-6 md:left-6 -scale-y-100" />
        <Corner className="bottom-5 right-5 md:bottom-6 md:right-6 -scale-100" />

        <div className="relative text-center">
          <p className="jj-eyebrow text-gold-300">Our promise</p>
          <h2 className="mt-3 font-besley font-semibold !text-white text-2xl 500:text-3xl md:text-[42px] leading-tight">
            JONAH Jewellery Assurance
          </h2>
          <p className="mt-2 text-white/70 text-sm md:text-lg font-nunito">Crafted by experts, cherished by you</p>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-gold-300" />
            <span className="w-2 h-2 rotate-45 bg-gold-300" />
            <span className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-gold-300" />
          </div>
        </div>

        <div className="relative mt-10 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-6">
          {assuranceData.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="relative w-20 h-20 md:w-24 md:h-24">
                <span className="absolute inset-0 rounded-full border border-gold-300/40 scale-110 transition-transform duration-500 group-hover:scale-125" />
                <span className="absolute inset-0 rounded-full bg-gradient-gold grid place-items-center text-wine text-3xl md:text-4xl shadow-[0_8px_24px_rgba(201,151,58,0.35)]">
                  {item.icon}
                </span>
              </div>
              <p className="mt-5 font-besley font-semibold text-gold-200 text-base md:text-lg leading-tight">{item.title}</p>
              <p className="text-white/70 text-xs md:text-sm mt-1">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default JewelleryAssuranceSection
