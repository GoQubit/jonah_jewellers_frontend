"use client"

import { MdOutlinePayments } from "react-icons/md"
import { RiShieldCheckLine } from "react-icons/ri"

interface RazorpayPaySectionProps {
  autopay?: boolean
  amount: number
  isProcessing: boolean
  onPay: () => void
}

export function RazorpayPaySection({ amount, isProcessing, onPay, autopay = false }: RazorpayPaySectionProps) {
  return (
    <div className="bg-white rounded-2xl shadow-card border border-gold-100 p-6">
      <div className="flex items-center gap-2 mb-1">
        <MdOutlinePayments size={20} />
        <h2 className="text-lg font-medium text-ink font-nunito">Pay Securely with Razorpay</h2>
      </div>

      <p className="text-muted-foreground mb-6 font-nunito">
        Cards, UPI, netbanking &amp; wallets — your payment is verified automatically, instantly.
      </p>

      <div className="flex justify-center mb-6">
        <div className="w-48 h-48 bg-gold-50 border border-gold-200 rounded-2xl flex flex-col items-center justify-center gap-2">
          <MdOutlinePayments size={56} className="text-brand" />
          <span className="text-brand font-semibold font-nunito">₹{amount.toLocaleString()}</span>
        </div>
      </div>

      <div className="bg-gold-50 border border-gold-200 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <RiShieldCheckLine />
          <h3 className="font-medium text-ink font-nunito">How it works</h3>
        </div>
        <ol className="text-sm text-muted-foreground space-y-1 font-nunito">
          {autopay ? (
            <>
              <li>1. Click &quot;Pay Now&quot; and choose your UPI app</li>
              <li>2. Approve the payment and the monthly UPI Autopay in one step</li>
              <li>3. Done! Next instalments are paid automatically on the due date</li>
            </>
          ) : (
            <>
              <li>1. Click &quot;Pay Now&quot; below</li>
              <li>2. Complete the payment on the Razorpay checkout window</li>
              <li>3. Your payment is verified automatically — no manual steps needed</li>
            </>
          )}
        </ol>
      </div>

      <button
        onClick={onPay}
        disabled={isProcessing}
        className={`w-full font-semibold py-3.5 px-4 rounded-xl transition-colors font-nunito text-white shadow-soft ${
          isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-button hover:brightness-95"
        }`}
      >
        {isProcessing ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Processing...
          </span>
        ) : (
          `Pay ₹${amount.toLocaleString()} Now`
        )}
      </button>
    </div>
  )
}
