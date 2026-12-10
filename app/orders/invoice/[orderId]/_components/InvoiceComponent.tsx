"use client"
import { formatDate } from "@/utils/formatDate"

// Shape of an order as the backend returns it (toJSON gives `id`, not `_id`).
export interface InvoiceOrderItem {
  product: string
  name: string
  productPrice: number
  makingCharges: number
  additionalCharges?: number
  totalPrice: number
  taxAmount: number
  totalAmount: number
  quantity: number
}
export interface InvoiceOrder {
  id: string
  items: InvoiceOrderItem[]
  amount: number
  taxAmount: number
  orderTotal?: number
  walletAmountUsed?: number
  totalAmount: number
  shippingAddress: {
    name?: string
    phone?: string
    email?: string
    line1?: string
    line2?: string
    city?: string
    state?: string
    pinCode?: string | number
    country?: string
  }
  paymentMode: string
  paymentStatus: string
  orderStatus: string
  createdAt: string
}

const inr = (n?: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(n) || 0)

export const invoiceNumber = (order?: { id?: string }) =>
  order?.id ? `JJ-${order.id.replace(/-/g, "").slice(0, 8).toUpperCase()}` : ""

const STATUS: Record<string, string> = {
  PAID: "Paid",
  PENDING: "Payment pending",
  FAILED: "Payment failed",
  REFUNDED: "Refunded",
}

/**
 * The invoice sheet. Same markup is shown on screen and captured for the PDF,
 * so it uses plain flex layouts that look right at phone and A4 width.
 */
export default function InvoiceComponent({ order }: { order: InvoiceOrder | null }) {
  if (!order) {
    return <div className="rounded-3xl bg-white border border-gold-100 shadow-card h-96 animate-pulse" />
  }
  const a = order.shippingAddress || {}
  const orderTotal = order.orderTotal ?? (Number(order.amount) || 0) + (Number(order.taxAmount) || 0)
  const wallet = Number(order.walletAmountUsed) || 0
  const online = Number(order.totalAmount) || 0
  const paid = order.paymentStatus === "PAID"

  return (
    <div id="invoice-sheet" className="rounded-3xl bg-white border border-gold-100 shadow-card overflow-hidden text-ink font-nunito">
      {/* Header band */}
      <div className="bg-gradient-wine text-white px-5 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo2.png" alt="Jonah Jewels" className="h-12 w-auto rounded-lg bg-white/95 px-2 py-1" />
          <div>
            <p className="font-besley text-xl font-semibold leading-tight">Invoice</p>
            <p className="text-xs text-white/70">Jonah Jewels · support@jonahjewels.com</p>
          </div>
        </div>
        <div className="text-right text-sm">
          <p className="text-gold-200 font-semibold">{invoiceNumber(order)}</p>
          <p className="text-white/75">{formatDate(order.createdAt)}</p>
        </div>
      </div>

      <div className="px-5 py-6 sm:px-8 space-y-6">
        {/* Bill to + status */}
        <div className="flex flex-wrap gap-6 justify-between">
          <div className="min-w-[200px] flex-1">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">Billed & shipped to</p>
            <p className="font-semibold">{a.name || "Customer"}</p>
            <div className="text-sm text-muted-foreground leading-relaxed">
              {a.line1 && <p>{a.line1}</p>}
              {a.line2 && <p>{a.line2}</p>}
              <p>{[a.city, a.state].filter(Boolean).join(", ")}{a.pinCode ? ` - ${a.pinCode}` : ""}</p>
              {a.country && <p>{a.country}</p>}
              {a.phone && <p>Phone: +91 {a.phone}</p>}
              {a.email && <p>Email: {a.email}</p>}
            </div>
          </div>
          <div className="min-w-[180px] text-sm space-y-1.5">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">Order details</p>
            <p><span className="text-muted-foreground">Order ID: </span><span className="break-all">{order.id}</span></p>
            <p><span className="text-muted-foreground">Payment: </span>
              <span className={paid ? "text-emerald-700 font-semibold" : "text-red-600 font-semibold"}>{STATUS[order.paymentStatus] || order.paymentStatus}</span>
            </p>
            <p><span className="text-muted-foreground">Paid via: </span>{order.paymentMode === "WALLET" ? "Kitty wallet" : wallet > 0 ? "Kitty wallet + online" : "Online"}</p>
          </div>
        </div>

        {/* Items */}
        <div className="rounded-2xl border border-gold-100 overflow-hidden">
          <div className="flex bg-gold-50 text-[11px] uppercase tracking-wide text-muted-foreground px-4 py-2.5">
            <span className="flex-1">Item</span>
            <span className="w-10 text-center">Qty</span>
            <span className="w-24 text-right">Amount</span>
          </div>
          {order.items.map((it, i) => (
            <div key={i} className="flex px-4 py-3 border-t border-gold-100 text-sm">
              <div className="flex-1 min-w-0 pr-2">
                <p className="font-semibold">{it.name}</p>
                <p className="text-xs text-muted-foreground">
                  Metal {inr(it.productPrice)} · Making {inr(it.makingCharges)}
                  {it.additionalCharges ? ` · Other ${inr(it.additionalCharges)}` : ""}
                </p>
              </div>
              <span className="w-10 text-center">{it.quantity}</span>
              <span className="w-24 text-right font-semibold">{inr(it.totalPrice)}</span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="ml-auto w-full max-w-sm text-sm space-y-2">
          <Row label="Subtotal" value={inr(order.amount)} />
          <Row label="GST (3%)" value={inr(order.taxAmount)} />
          <div className="border-t border-gold-100 pt-2">
            <Row label="Order total" value={inr(orderTotal)} bold />
          </div>
          {wallet > 0 && <Row label="Paid from kitty wallet" value={`- ${inr(wallet)}`} green />}
          {(wallet === 0 || online > 0) && (
            <Row label={paid ? "Paid online" : "Amount due"} value={inr(online)} />
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground pt-2 border-t border-gold-100">
          Thank you for shopping with Jonah Jewels. For any queries, email support@jonahjewels.com
        </p>
      </div>
    </div>
  )
}

function Row({ label, value, bold, green }: { label: string; value: string; bold?: boolean; green?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "font-semibold text-base" : ""} ${green ? "text-emerald-700" : ""}`}>
      <span className={bold || green ? "" : "text-muted-foreground"}>{label}</span>
      <span>{value}</span>
    </div>
  )
}
