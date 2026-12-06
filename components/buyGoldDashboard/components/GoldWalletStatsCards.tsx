import { Card } from "@/components/ui/Card"
import { GoldWalletInfo } from "@/types/goldWalletType"
import { AiFillGold } from "react-icons/ai"
import { RiWallet3Line } from "react-icons/ri"
import { GiLockedChest } from "react-icons/gi"
import { FaArrowTrendUp } from "react-icons/fa6"

export function GoldWalletStatsCards({ goldWalletInfo }: { goldWalletInfo: GoldWalletInfo | null }) {
  const formatCurrency = (amount?: number) => `₹${(amount || 0).toLocaleString()}`
  const formatGrams = (grams?: number) => `${(grams || 0).toFixed(3)}g`

  const stats = [
    {
      title: "Total Gold Owned",
      value: formatGrams(goldWalletInfo?.goldWeight),
      icon: AiFillGold,
      bgColor: "bg-amber-500",
      textColor: "text-white",
    },
    {
      title: "Available to Withdraw",
      value: formatGrams(goldWalletInfo?.availableGoldWeight),
      icon: RiWallet3Line,
      bgColor: "bg-green-500",
      textColor: "text-white",
    },
    {
      title: "Locked Gold",
      value: formatGrams(goldWalletInfo?.lockedGoldWeight),
      icon: GiLockedChest,
      bgColor: "bg-blue-500",
      textColor: "text-white",
    },
    {
      title: "Current Value",
      value: formatCurrency(goldWalletInfo?.currentValueInr),
      icon: FaArrowTrendUp,
      bgColor: "bg-[#A8741F]",
      textColor: "text-white",
    },
  ]

  const [hero, ...rest] = stats
  const HeroIcon = hero.icon

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 my-6 md:my-8">
      {/* Gold balance highlight (wine + gold design) */}
      <div className="col-span-2 lg:col-span-1 jj-hero-gold p-5 md:p-6">
        <div className="absolute -right-8 -bottom-12 w-40 h-40 rounded-full bg-white/20 pointer-events-none" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="jj-eyebrow text-wine/80">My Gold Balance</p>
            <p className="text-xs md:text-sm mt-2 text-ink/70">{hero.title}</p>
            <p className="text-4xl md:text-3xl font-semibold font-besley mt-1 text-ink">{hero.value}</p>
          </div>
          <span className="w-11 h-11 rounded-full bg-white/30 grid place-items-center text-wine">
            <HeroIcon className="h-5 w-5" />
          </span>
        </div>
      </div>

      {rest.map((stat, index) => {
        const IconComponent = stat.icon
        return (
          <Card key={index} className={`jj-card !border-0 p-4 md:p-6 ${index === 2 ? "col-span-2 lg:col-span-1" : ""}`}>
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-full bg-gold-100 grid place-items-center text-brand">
                <IconComponent className="w-4 h-4" />
              </span>
              <p className="text-xs md:text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-lg md:text-2xl font-semibold font-besley text-ink">{stat.value}</p>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
