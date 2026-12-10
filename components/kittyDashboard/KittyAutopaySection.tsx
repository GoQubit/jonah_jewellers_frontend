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

type Props = { plan: InvestmentPlan; onChanged: () => void }

/**
 * UPI Autopay controls for one kitty.
 * Statuses from the backend: OFF | PENDING_AUTH | ACTIVE | PAUSED | CANCELLED | FAILED
 */
export function KittyAutopaySection({ plan, onChanged }: Props) {
  const user = useSelector((state: RootState) => state.user)
  const [busy, setBusy] = useState(false)
  const [confirmOff, setConfirmOff] = useState(false)
  const status = plan.autopayStatus || "OFF"
  const amount = `₹${Number(plan.monthlyInstallment || 0).toLocaleString()}`

  const enable = async () => {
    setBusy(true)
    try {
      const res = await enableKittyAutopayApi(plan.id)
      if (!res || (res.status !== 200 && res.status !== 201) || !res.data?.razorpayOrder) {
        Toast.error(res?.data?.message || "Could not start autopay setup. Please try again.")
        return
      }
      const result = await openAutopayCheckout(
        res.data,
        {
          name: [user?.firstName, user?.lastName].filter(Boolean).join(" "),
          email: user?.email,
          contact: user?.mobileNumber,
        },
        `Kitty autopay setup (${amount}/month)`
      )
      if (result.status === "success") {
        Toast.success("Autopay is ON. Next instalments will be paid automatically.")
      } else if (result.status === "failed") {
        Toast.error(result.message || "Autopay setup failed. Please try again.")
      } else if (result.status === "verify_failed") {
        Toast.error(result.message || "We couldn't confirm the payment yet. Please refresh in a minute.")
      } else if (result.status === "script_error") {
        Toast.error("Couldn't load Razorpay. Check your internet connection.")
      }
      // "dismissed": the mandate stays pending; the card shows a Cancel option.
    } finally {
      setBusy(false)
      onChanged()
    }
  }

  const disable = async () => {
    setConfirmOff(false)
    setBusy(true)
    try {
      const res = await disableKittyAutopayApi(plan.id)
      if (res?.status === 200) Toast.success("Autopay turned off. You can pay each month with Pay Now.")
      else Toast.error(res?.data?.message || "Could not turn off autopay. Please try again.")
    } finally {
      setBusy(false)
      onChanged()
    }
  }

  const btn =
    "w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-60"

  return (
    <div className="rounded-2xl border border-gold-100 bg-gold-50/60 p-3.5">
      {status === "ACTIVE" ? (
        <>
          <div className="flex items-center gap-2">
            <BsPatchCheckFill className="text-emerald-600 shrink-0" />
            <span className="font-semibold text-sm text-ink">Autopay ON</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            {amount} is debited automatically from your UPI on each due date
            {plan.nextDueDate ? <> (next: {formatDate(plan.nextDueDate)})</> : null}.
          </p>
          <button
            onClick={() => setConfirmOff(true)}
            disabled={busy}
            className="mt-2 text-xs font-semibold text-wine underline underline-offset-2 disabled:opacity-60"
          >
            {busy ? "Please wait…" : "Turn off autopay"}
          </button>
        </>
      ) : status === "PENDING_AUTH" ? (
        <>
          <div className="flex items-center gap-2">
            <MdOutlineAutorenew className="text-brand shrink-0 animate-spin [animation-duration:2s]" />
            <span className="font-semibold text-sm text-ink">Autopay setup pending</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            Approve the mandate in your UPI app. This can take a few minutes to update.
          </p>
          <div className="mt-2 flex gap-3">
            <button onClick={onChanged} disabled={busy} className="text-xs font-semibold text-brand underline underline-offset-2">
              Refresh status
            </button>
            <button onClick={disable} disabled={busy} className="text-xs font-semibold text-wine underline underline-offset-2">
              {busy ? "Please wait…" : "Cancel setup"}
            </button>
          </div>
        </>
      ) : (
        <>
          {(status === "FAILED" || status === "PAUSED") && (
            <div className="mb-2 flex items-start gap-2 text-xs text-red-700">
              <IoWarningOutline className="mt-0.5 shrink-0" />
              <span>
                {status === "PAUSED" ? "Autopay is paused." : "Last autopay attempt failed."}
                {plan.lastAutopayError ? ` ${plan.lastAutopayError}` : ""}
              </span>
            </div>
          )}
          <p className="text-xs text-muted-foreground leading-relaxed mb-2.5">
            Never miss an instalment. Pay this month&apos;s {amount} now and approve UPI Autopay. Future months are paid automatically.
          </p>
          <button onClick={enable} disabled={busy} className={`${btn} bg-gradient-wine text-white`}>
            <MdOutlineAutorenew className="w-4 h-4" />
            {busy ? "Opening Razorpay…" : status === "FAILED" || status === "CANCELLED" ? "Set up autopay again" : "Enable Autopay"}
          </button>
        </>
      )}

      <ConfirmationModal
        isOpen={confirmOff}
        onClose={() => setConfirmOff(false)}
        onConfirm={disable}
        title="Turn off autopay?"
        description="Your UPI mandate will be cancelled. You'll need to pay each instalment yourself with Pay Now."
        confirmText="Turn off"
        cancelText="Keep autopay"
      />
    </div>
  )
}
