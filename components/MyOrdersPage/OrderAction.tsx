"use client"
import { IoEye } from "react-icons/io5"
import { Button } from "../ui/buttons/Button"
import { LuDownload } from "react-icons/lu"
import { Order } from "@/types/orderType"
import { BiChevronRight } from "react-icons/bi"
import { cn } from "@/utils/cn"
import { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import ConfirmationModal from "../ui/ConfirmationModal"
import { cancelOrderApi } from "@/lib/api/order/orderApis"
import Toast from "../Toast/Toast"

interface OrderActionsProps {
  order: Order
  onChanged?: () => void
}

// Matches the refund policy: cancel within 24 hours, before shipping.
const CANCEL_WINDOW_MS = 24 * 60 * 60 * 1000

export function OrderActions({ order, onChanged }: OrderActionsProps) {
  const [showAddress, setShowAddress] = useState(false)
  const [confirmCancel, setConfirmCancel] = useState(false)
  const [cancelling, setCancelling] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const isPaid = order.paymentStatus === "PAID"
  const isCancelled = order.orderStatus === "CANCELLED"
  const withinWindow = !order.createdAt || Date.now() - new Date(order.createdAt).getTime() < CANCEL_WINDOW_MS
  // Cancel button is switched off for now (cancellations via support email).
  // Set CANCEL_ENABLED = true to bring it back.
  const CANCEL_ENABLED = false
  const canCancel = CANCEL_ENABLED && ["PLACED", "CONFIRMED"].includes(order.orderStatus) && isPaid && withinWindow
  const wallet = Number(order.walletAmountUsed) || 0
  const online = isPaid ? Number(order.totalAmount) || 0 : 0
  const a: any = order.shippingAddress || {}

  const cancel = async () => {
    setCancelling(true)
    const res = await cancelOrderApi(order.id, "Cancelled by customer")
    setCancelling(false)
    if (res?.status === 200) {
      Toast.success("Order cancelled")
      onChanged?.()
    } else {
      Toast.error(res?.data?.message || "Could not cancel this order. Please email support@jonahjewels.com")
    }
  }

  const refundNote = [
    wallet > 0 ? `₹${wallet.toLocaleString("en-IN")} goes back to your kitty wallet right away` : "",
    online > 0 ? `₹${online.toLocaleString("en-IN")} paid online is refunded to your payment method in 7-10 business days` : "",
  ].filter(Boolean).join(", and ")

  return (
    <div className="flex flex-wrap gap-3">
      <div className="w-full flex flex-col gap-4 sm:mt-2 sm:flex-row md:items-center justify-between">
        <button
          type="button"
          onClick={() => setShowAddress((s) => !s)}
          className="group inline-flex items-center gap-2 text-left text-sm font-medium text-foreground hover:underline"
          aria-expanded={showAddress}
        >
          <span>View Shipping Address</span>
          <BiChevronRight className={cn("h-4 w-4 transition-transform", showAddress && "rotate-90")} aria-hidden="true" />
        </button>

        <div className="flex flex-wrap gap-2">
          {order?.trackingLink && !isCancelled && (
            // Courier site: open outside the app
            <a href={order.trackingLink} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <IoEye className="h-4 w-4" /> Track Order
              </Button>
            </a>
          )}

          {isPaid && (
            <Button variant="outline" size="sm" className="gap-2 bg-transparent"
              onClick={() => router.push(`${pathname}/invoice/${order.id}`)}
            >
              <LuDownload className="h-4 w-4" /> Invoice
            </Button>
          )}

          {canCancel && (
            <Button variant="outline" size="sm" className="gap-2 bg-transparent !border-red-200 !text-red-600"
              onClick={() => setConfirmCancel(true)} disabled={cancelling}
            >
              {cancelling ? "Cancelling..." : "Cancel order"}
            </Button>
          )}
        </div>
      </div>

      {isCancelled && (
        <p className="w-full text-xs text-muted-foreground">
          {order.cancellationReason || "This order was cancelled."}
        </p>
      )}
      {!isCancelled && order.paymentStatus === "PENDING" && (
        <p className="w-full text-xs text-amber-700">
          Payment not completed. Unpaid orders are cancelled automatically after 30 minutes.
        </p>
      )}

      {showAddress && order.shippingAddress ? (
        <address className="w-full rounded-lg border border-border bg-muted/40 p-4 not-italic text-sm leading-6 text-foreground">
          <div className="font-medium">{a.name}</div>
          {(a.line1 || a.addressLine1) && <div>{a.line1 || a.addressLine1}</div>}
          {a.line2 && <div>{a.line2}</div>}
          <div>
            {a.city}{a.state ? `, ${a.state}` : ""} {a.pinCode}
          </div>
          <div>{a.country}</div>
          {a.phone ? <div>Phone: {a.phone}</div> : null}
        </address>
      ) : null}

      <ConfirmationModal
        isOpen={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        onConfirm={() => { setConfirmCancel(false); cancel() }}
        title="Cancel this order?"
        description={refundNote ? `${refundNote}.` : "Your order will be cancelled."}
        confirmText="Cancel order"
        cancelText="Keep order"
      />
    </div>
  )
}
