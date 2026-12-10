"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { FaCrown } from "react-icons/fa"
import { IoMdTime } from "react-icons/io"
import { BsLightningCharge } from "react-icons/bs"
import { cn } from "@/utils/cn"

interface PlanDurationSelectorProps {
  selectedPlan: string
  setSelectedPlan: (plan: string) => void
}

// Same plans and benefits as the Kitty Plans page.
export const KITTY_PLANS = [
  {
    id: "12-month",
    months: 12,
    title: "12 Months",
    tag: "Best value",
    benefit: "Pay 11, get the 12th month free",
    Icon: FaCrown,
  },
  {
    id: "6-month",
    months: 6,
    title: "6 Months",
    benefit: "30% off making charges",
    Icon: IoMdTime,
  },
  {
    id: "3-month",
    months: 3,
    title: "3 Months",
    benefit: "20% off making charges",
    Icon: BsLightningCharge,
  },
]

export function PlanDurationSelector({ selectedPlan, setSelectedPlan }: PlanDurationSelectorProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const choose = (id: string) => {
    setSelectedPlan(id)
    // keep the URL in sync (no page reload / scroll jump)
    const params = new URLSearchParams(searchParams.toString())
    params.set("plan", id)
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-3">Choose your plan*</label>
      <div className="grid grid-cols-3 gap-2 sm:gap-3" role="radiogroup" aria-label="Kitty plan duration">
        {KITTY_PLANS.map(({ id, title, tag, benefit, Icon }) => {
          const active = selectedPlan === id
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => choose(id)}
              className={cn(
                "relative rounded-2xl border-[1.5px] p-3 text-left transition-all duration-200 active:scale-[0.98]",
                active
                  ? "border-brand bg-gold-50 shadow-[0_10px_24px_-14px_rgba(168,116,31,0.8)]"
                  : "border-gold-100 bg-white hover:border-gold-300"
              )}
            >
              {tag && (
                <span className="absolute -top-2.5 left-3 rounded-full bg-wine px-2 py-0.5 text-[10px] font-semibold text-gold-200">
                  {tag}
                </span>
              )}
              <span className={cn("w-8 h-8 rounded-full grid place-items-center mb-2", active ? "bg-gradient-button text-white" : "bg-gold-100 text-brand")}>
                <Icon className="w-4 h-4" />
              </span>
              <span className="block font-semibold text-ink text-sm sm:text-base">{title}</span>
              <span className="block text-[11px] sm:text-xs text-muted-foreground leading-snug mt-0.5">{benefit}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
