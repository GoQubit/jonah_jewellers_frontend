import { RiShoppingBag4Line, RiWallet3Line } from "react-icons/ri";
import { LuCalendarDays } from "react-icons/lu";
import { TbTargetArrow } from "react-icons/tb";
import { Card } from "../ui/Card";
import { useRouter } from "next/navigation";
import { DashboardInfoDataType } from "./KittyDashboard";


interface StatsCardsProps {
  data: DashboardInfoDataType
}

export function StatsCards({ data }: StatsCardsProps) {
  const formatCurrency = (amount: number) => `₹ ${amount.toLocaleString()}`

  const statsCards = [
    {
      title: "Total Investment Value",
      value: formatCurrency(data?.totalInvestmentValue),
      icon: RiWallet3Line,
      bgColor: "bg-amber-500",
      textColor: "text-white",

    },
    {
      title: "Available for Shopping",
      value: formatCurrency(data?.availableForShopping),
      icon: RiShoppingBag4Line,
      bgColor: "bg-green-500",
      textColor: "text-white",
    },
    {
      title: "Monthly Commitment",
      value: formatCurrency(data?.monthlyCommitment),
      icon: LuCalendarDays,
      bgColor: "bg-blue-500",
      textColor: "text-white",
    },
    {
      title: "Active Plans",
      value: `${data?.activePlan}/${data?.totalPlans}`,
      icon: TbTargetArrow,
      bgColor: "bg-purple-500",
      textColor: "text-white",
    },
  ]

  const [hero, ...rest] = statsCards
  const HeroIcon = hero.icon

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 md:mt-8">
      {/* Highlight card (wine + gold design) */}
      <div className="col-span-2 lg:col-span-1 jj-hero-wine p-5 md:p-6">
        <div className="absolute -right-14 -top-14 w-48 h-48 mandala-bg opacity-20 pointer-events-none" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="jj-eyebrow text-gold-300">My Kitty</p>
            <p className="text-xs md:text-sm mt-2 text-white/75 font-nunito">{hero.title}</p>
            <p className="text-3xl md:text-3xl font-semibold font-besley mt-1 text-white">{hero.value}</p>
          </div>
          <span className="w-11 h-11 rounded-full bg-white/10 grid place-items-center text-gold-300">
            <HeroIcon className="h-5 w-5" />
          </span>
        </div>
      </div>

      {rest.map((card, index) => {
        const Icon = card.icon
        return (
          <Card key={index} className={`jj-card !border-0 p-4 md:p-6 ${index === 2 ? "col-span-2 lg:col-span-1" : ""}`}>
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-full bg-gold-100 grid place-items-center text-brand">
                <Icon className="h-4 w-4" />
              </span>
              <p className="text-xs md:text-sm font-nunito text-muted-foreground">{card.title}</p>
              <p className="text-lg md:text-2xl font-semibold font-besley text-ink">{card.value}</p>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
