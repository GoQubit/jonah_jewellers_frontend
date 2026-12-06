"use client"

import { BiCopy } from "react-icons/bi"
import NotificationPopup from "../ui/NotifiicationPopup"
import { useState } from "react";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { RiQrScan2Line } from "react-icons/ri";


interface QRCodeSectionProps {
  onPaymentMade: () => void
}

export function QRCodeSection({ onPaymentMade }: QRCodeSectionProps) {
  const [copyCode, setCopyCode] = useState(false);

  const paymentId = "9568353421-2@axl"

  const copyPaymentId = () => {
    navigator.clipboard.writeText(paymentId)
    setCopyCode(true);
    setTimeout(() => setCopyCode(false), 2000);
  }

  return (
    <div className="bg-white rounded-2xl shadow-card border border-gold-100 p-6">
      <div className="flex items-center gap-2 mb-1">
        <MdOutlineQrCodeScanner size={20} />
        <h2 className="text-lg font-medium text-ink font-nunito">Scan QR Code</h2>
      </div>

      <p className="text-muted-foreground mb-6 font-nunito">Scan. Pay. Done. UPI — India’s fastest way to pay!</p>

      <div className="flex justify-center mb-6">
        <div className="relative">
          <img src="/images/jonah_qr.jpeg" alt="" className="w-[150px] h-[150px] md:w-[200px] md:h-[200px]" />
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-muted-foreground">Pay to: {paymentId}</span>
        <button onClick={copyPaymentId} className="p-1 hover:bg-gray-100 rounded">
          <BiCopy className="w-4 h-4 text-muted-foreground" />
        </button>
        <NotificationPopup
          message="Copied UPI id"
          visible={copyCode}
          className="bg-green-500 text-white"
        />

      </div>

      <div className="bg-gold-50 border border-gold-200 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <RiQrScan2Line />

          <h3 className="font-medium text-ink font-nunito">How to pay</h3>
        </div>
        <ol className="text-sm text-muted-foreground space-y-1 font-nunito ">
          <li>1. Open your UPI app (Google Pay, PhonePe, etc.)</li>
          <li>2. Tap "Scan & Pay" or QR scanner</li>
          <li>3. Scan the QR code above</li>
          <li>4. Verify amount and complete payment</li>
        </ol>
      </div>

      <button
        onClick={onPaymentMade}
        className="w-full bg-brand hover:bg-brandDark text-white font-medium py-3 px-4 rounded-lg transition-colors font-besley"
      >
        I've made the payment
      </button>
    </div>
  )
}
