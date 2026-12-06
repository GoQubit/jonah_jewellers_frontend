"use client"
import { BiSolidDiscount } from "react-icons/bi"
import { CiShop } from "react-icons/ci"
import { FiPlus } from "react-icons/fi"
import { Card } from "../ui/Card"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { CouponModal } from "./CouponModal"


export function ActionButtons() {
  const router = useRouter()
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false)

  const actionItems = [
    {
      title: "New Kitty Investment Plan",
      subtitle: "Start Your Saving Journey",
      icon: FiPlus,
      bgColor: "bg-gold-100",
      iconColor: "text-brand",
      borderColor: "border-gold-100",
      onClick: () => router.push('/start-kitty')
    },
    {
      title: "Shop Jewellery",
      subtitle: "Use your investments",
      icon: CiShop,
      bgColor: "bg-gold-100",
      iconColor: "text-brand",
      borderColor: "border-gold-100",
      onClick: () => router.push('/shop/jewellery')
    },
    {
      title: "My Coupons",
      subtitle: "3 Available",
      icon: BiSolidDiscount,
      bgColor: "bg-gold-100",
      iconColor: "text-brand",
      borderColor: "border-gold-100",
      onClick: () => setIsCouponModalOpen(true),
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
      {actionItems.map((item, index) => {
        const Icon = item.icon
        return (
          <Card
            key={index}
            className={`bg-white ${item.borderColor} p-4 py-3 cursor-pointer hover:shadow-md transition-shadow`}
            onClick={item.onClick}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 grid place-items-center rounded-full ${item.bgColor}`}>
                <Icon className={`h-5 w-5 ${item.iconColor}`} />
              </div>
              <div>
                <h3 className="font-semibold text-ink">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.subtitle}</p>
              </div>
            </div>
          </Card>
        )
      })}

      <CouponModal isOpen={isCouponModalOpen} onClose={() => setIsCouponModalOpen(false)} />
    </div>
  )
}
