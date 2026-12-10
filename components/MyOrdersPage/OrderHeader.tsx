import { Order } from "@/types/orderType"
import { Badge } from "../ui/Badge"
import { useState } from "react"
import { TbCopy, TbCopyCheckFilled } from "react-icons/tb"
import { truncateId } from "@/utils/truncateId"

interface OrderHeaderProps {
  order: Order
}

const statusConfig: any = {
  DELIVERED: {
    label: "Delivered",
    className: "bg-green-100 text-green-800 hover:bg-green-100",
  },
  SHIPPED: {
    label: "Shipped",
    className: "bg-orange-100 text-orange-800 hover:bg-orange-100",
  },
  PLACED: {
    label: "Placed",
    className: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  },
  CONFIRMED: {
    label: "Confirmed",
    className: "bg-indigo-100 text-indigo-800 hover:bg-indigo-100",
  },
  CANCELLED: {
    label: "Cancelled",
    className: "bg-red-100 text-red-700 hover:bg-red-100",
  },
}

// Shown next to the status when payment isn't done
const paymentBadge: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Payment pending", className: "bg-amber-100 text-amber-800 hover:bg-amber-100" },
  FAILED: { label: "Payment failed", className: "bg-red-50 text-red-600 hover:bg-red-50" },
  REFUNDED: { label: "Refunded", className: "bg-slate-100 text-slate-700 hover:bg-slate-100" },
}

export function OrderHeader({ order }: OrderHeaderProps) {
  const status = statusConfig[order?.orderStatus] || { label: order?.orderStatus, className: "bg-gray-100 text-gray-700" }
  const pay = order?.orderStatus !== "CANCELLED" ? paymentBadge[order?.paymentStatus] : undefined
  const orderTotal = order.orderTotal ?? order.totalAmount
  const wallet = Number(order.walletAmountUsed) || 0
  const itemCount = order.items.reduce((n: number, i: any) => n + (i.quantity || 1), 0)
  const [copied, setCopied] = useState(false)

  async function copyId(orderId: string) {
    try {
      await navigator.clipboard.writeText(orderId)
      setCopied(true)
      const t = setTimeout(() => setCopied(false), 1500)
      return () => clearTimeout(t)
    } catch { }
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2 self-start ">
        <h3 className="text-sm md:text-lg font-medium">Order: {truncateId(order.id)}</h3>

        <Badge className={status?.className}>{status?.label}</Badge>
        {pay && <Badge className={pay.className}>{pay.label}</Badge>}

        <button
          type="button"
          onClick={() => copyId(order.id)}
          aria-label="Copy order ID"
          className=" inline-flex items-center justify-center rounded-md border border-transparent text-foreground/60"
          title="Copy order ID"
        >
          {copied ? <TbCopyCheckFilled className="h-5 w-5" /> : <TbCopy className="h-5 w-5" />}
        </button>

      </div>

      <div className="flex flex-col md:items-end gap-1">
        <div className="text-lg md:text-2xl font-medium">₹{Number(orderTotal).toLocaleString("en-IN")}</div>
        <div className="text-sm text-muted-foreground">
          {itemCount} {itemCount === 1 ? "item" : "items"}
          {wallet > 0 && <> · ₹{wallet.toLocaleString("en-IN")} from wallet</>}
        </div>
      </div>
    </div>
  )
}
