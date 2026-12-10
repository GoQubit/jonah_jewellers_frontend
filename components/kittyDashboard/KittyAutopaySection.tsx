"use client"
import { useState } from "react"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import { MdOutlineAutorenew } from "react-icons/md"
import { BsPatchCheckFill } from "react-icons/bs"
import { IoWarningOutline } from "react-icons/io5"
import Toast from "../Toast/Toast"
import ConfirmationModal from "../ui/ConfirmationModal"
import { enableKittyAutopayApi, disableKittyAutopayApi } from "@/lib/api/kittyApis/kittyApis"
import { openAutopayCheckout } from "@/lib/razorpay/openAutopayCheckout"
import { formatDate } from "@/utils/formatDate"
import type { InvestmentPlan } from "./InvestmentPlansSection"

/**
 * One-step "Pay Now": pays the next instalment AND approves UPI Autopay in the
 * customer's UPI app (like Spotify/Netflix). Backend: POST .../autopay/enable
 * creates the mandate order for the next instalment.
 */
export function useKittyAutopay(plan: InvestmentPlan, onChanged: () => void) {
  const user = useSelector((state: RootState) => state.user)
  const [busy, setBusy] = useState(false)
  const amount = `₹${Number(plan.monthlyInstallment || 0).toLocaleString()}`

  const payWithAutopay = async () => {
    setBusy(true)
    try {
      const res = await enableKittyAutopayApi(plan.id)
      if (!res || (res.status !== 200 && res.status !== 201) || !res.data?.razorpayOrder) {
        Toast.error(res?.data?.message || "Could not start the payment. Please try again.")
        return
      }
      const result = await openAutopayCheckout(
        res.data,
        {
          name: [user?.firstName, user?.lastName].filter(Boolean).join(" "),
          email: user?.email,
          contact: user?.mobileNumber,
        },
        `Kitty instalment + monthly autopay (${amount})`
      )
      if (result.status === "success") {
        Toast.success("Payment done and autopay is ON. Next instalments will be paid automatically.")
      } else if (result.status === "failed") {
        Toast.error(result.message || "Payment failed. Please try again.")
      } else if (result.status === "verify_failed") {
        Toast.error(result.message || "We couldn't confirm the payment yet. Please refresh in a minute.")
      } else if (result.status === "script_error") {
        Toast.error("Couldn't load Razorpay. Check your internet connection.")
      }
    } finally {
      setBusy(false)
      onChanged()
    }
  }

  const turnOff = async () => {
    setBusy(true)
    try {
      const res = await disableKittyAutopayApi(plan.id)
      if (res?.status === 200) Toast.success("Autopay turned off. You can pay each month with Pay Now.")
      else Toast.error(res?.data?.message || "Could not update autopay. Please try again.")
    } finally {
      setBusy(false)
      onChanged()
    }
  }

  return { busy, payWithAutopay, turnOff }
}

type Props = {
  plan: InvestmentPlan
  onChanged: () => void
  busy: boolean
  turnOff: () => void
}

/** Shows autopay status on a kitty card. Nothing is shown while autopay is simply off. */
export function KittyAutopayStatus({ plan, onChanged, busy, turnOff }: Props) {
  const [confirmOff, setConfirmOff] = useState(false)
  const status = plan.autopayStatus || "OFF"
  const amount = `₹${Number(plan.monthlyInstallment || 0).toLocaleString()}`

  if (status === "ACTIVE") {
    return (
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3.5">
        <div className="flex items-center gap-2">
          <BsPatchCheckFill className="text-emerald-600 shrink-0" />
          <span className="font-semibold text-sm text-ink">Autopay ON</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          {amount} is paid automatically from your UPI on each due date
          {plan.nextDueDate ? <> (next: {formatDate(plan.nextDueDate)})</> : null}.
        </p>
        <button
          onClick={() => setConfirmOff(true)}
          disabled={busy}
          className="mt-2 text-xs font-semibold text-wine underline underline-offset-2 disabled:opacity-60"
        >
          Turn off autopay
        </button>
        <ConfirmationModal
          isOpen={confirmOff}
          onClose={() => setConfirmOff(false)}
          onConfirm={() => {
            setConfirmOff(false)
            turnOff()
          }}
          title="Turn off autopay?"
          description="Your UPI mandate will be cancelled. You'll need to pay each instalment yourself."
          confirmText="Turn off"
          cancelText="Keep autopay"
        />
      </div>
    )
  }

  if (status === "PENDING_AUTH") {
    return (
      <div className="rounded-2xl border border-gold-100 bg-gold-50/60 p-3.5">
        <div className="flex items-center gap-2">
          <MdOutlineAutorenew className="text-brand shrink-0 animate-spin [animation-duration:2s]" />
          <span className="font-semibold text-sm text-ink">Payment in progress</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          Finish the payment in your UPI app. It can take a few minutes to update here.
        </p>
        <div className="mt-2 flex gap-3">
          <button onClick={onChanged} disabled={busy} className="text-xs font-semibold text-brand underline underline-offset-2">
            Refresh status
          </button>
          <button onClick={turnOff} disabled={busy} className="text-xs font-semibold text-wine underline underline-offset-2">
            {busy ? "Please wait…" : "Cancel and pay again"}
          </button>
        </div>
      </div>
    )
  }

  if (status === "FAILED" || status === "PAUSED") {
    return (
      <div className="flex items-start gap-2 rounded-2xl border border-red-100 bg-red-50/60 p-3 text-xs text-red-700">
        <IoWarningOutline className="mt-0.5 shrink-0" />
        <span>
          {status === "PAUSED" ? "Autopay is paused." : "Autopay could not be set up."}
          {plan.lastAutopayError ? ` ${plan.lastAutopayError}` : ""} Tap Pay Now to pay and turn it on again.
        </span>
      </div>
    )
  }

  return null
}
