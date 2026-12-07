"use client"
import React from "react"
import { HiArrowRight } from "react-icons/hi2"

export type HeroChip = { icon: React.ReactNode; label: React.ReactNode }

interface PageHeroProps {
  variant?: "wine" | "gold"
  eyebrow: string
  title: React.ReactNode
  highlight?: React.ReactNode
  description?: React.ReactNode
  ctaLabel?: string
  /** id of the element to scroll to when the button is pressed */
  ctaTarget?: string
  chips?: HeroChip[]
  /** optional right-side visual (image, number block...) */
  aside?: React.ReactNode
}

// Shared hero used by Kitty Plan, Buy Gold and Jonah Seller pages, so they all
// share the same rounded wine/gold card style as the home page cards.
export default function PageHero({
  variant = "wine",
  eyebrow,
  title,
  highlight,
  description,
  ctaLabel,
  ctaTarget,
  chips = [],
  aside,
}: PageHeroProps) {
  const wine = variant === "wine"
  const scroll = () => {
    if (ctaTarget) document.getElementById(ctaTarget)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section className="pt-4 md:pt-6">
      <div className="wrapper">
        <div
          className={`relative overflow-hidden rounded-3xl px-5 py-6 md:px-14 md:py-14 ${
            wine
              ? "bg-gradient-wine text-white shadow-[0_24px_50px_-24px_rgba(58,11,22,0.6)]"
              : "bg-gradient-gold text-ink shadow-[0_24px_50px_-24px_rgba(168,116,31,0.6)]"
          }`}
        >
          {/* soft mandala, edges faded so no square shows */}
          <div
            aria-hidden="true"
            className={`absolute -right-24 -top-24 w-[460px] h-[460px] mandala-bg pointer-events-none ${wine ? "opacity-[0.14]" : "opacity-[0.22]"}`}
            style={{ maskImage: "radial-gradient(circle, black 30%, transparent 68%)", WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 68%)" }}
          />
          <div
            aria-hidden="true"
            className={`hidden md:block absolute -left-20 -bottom-28 w-72 h-72 rounded-full ${wine ? "bg-gold-300/10" : "bg-white/25"}`}
          />

          <div className={`relative flex flex-col ${aside ? "lg:flex-row lg:items-center lg:justify-between" : "items-center text-center"} gap-6 md:gap-10`}>
            <div className={`w-full min-w-0 ${aside ? "lg:max-w-[560px] text-center lg:text-left" : "max-w-3xl"} jj-fade-up`}>
              <p className={`jj-eyebrow ${wine ? "text-gold-300" : "text-wine/80"}`}>{eyebrow}</p>
              <h1 className={`mt-2 md:mt-3 font-besley font-semibold text-[22px] leading-snug md:text-[44px] md:leading-tight ${wine ? "!text-white" : "!text-ink"}`}>
                {title}
                {highlight && (
                  <span className={`block md:mt-1 font-besley font-semibold ${wine ? "text-gold-300" : "text-wine"}`}>{highlight}</span>
                )}
              </h1>
              {description && (
                <p className={`mt-2 md:mt-4 text-[13px] md:text-lg leading-relaxed font-nunito line-clamp-2 md:line-clamp-none ${wine ? "text-white/75" : "text-ink/75"}`}>
                  {description}
                </p>
              )}

              {chips.length > 0 && (
                <div className={`mt-4 md:mt-6 -mx-5 px-5 md:mx-0 md:px-0 flex flex-nowrap md:flex-wrap gap-2 overflow-x-auto no-scrollbar ${aside ? "justify-start md:justify-center lg:justify-start" : "justify-start md:justify-center"}`}>
                  {chips.map((c, i) => (
                    <span
                      key={i}
                      className={`shrink-0 whitespace-nowrap flex items-center gap-2 rounded-full px-3 py-1.5 md:px-3.5 text-xs md:text-sm font-semibold ${
                        wine ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-white/40 text-ink ring-1 ring-white/50"
                      }`}
                    >
                      <span className={wine ? "text-gold-300" : "text-wine"}>{c.icon}</span>
                      {c.label}
                    </span>
                  ))}
                </div>
              )}

              {ctaLabel && (
                <button
                  onClick={scroll}
                  className={`mt-8 hidden md:inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm md:text-base font-semibold transition-all duration-300 hover:gap-3 active:scale-[0.98] ${
                    wine
                      ? "bg-gradient-gold text-wine shadow-[0_10px_24px_-10px_rgba(201,151,58,0.9)]"
                      : "bg-wine text-white shadow-[0_10px_24px_-10px_rgba(58,11,22,0.8)]"
                  }`}
                >
                  {ctaLabel} <HiArrowRight />
                </button>
              )}
            </div>

            {/* the picture is hidden on phones so the form below stays in view */}
            {aside && <div className="relative shrink-0 hidden md:flex justify-center jj-fade-up" style={{ animationDelay: "120ms" }}>{aside}</div>}
          </div>
        </div>
      </div>
    </section>
  )
}
