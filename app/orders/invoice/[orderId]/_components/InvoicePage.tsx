"use client"

import { useEffect, useState } from "react"
import { Download, Printer } from "lucide-react"
import InvoiceComponent, { invoiceNumber } from "./InvoiceComponent"
import { getOrderDetailsApi } from "@/lib/api/order/orderApis"
import { canSaveFilesInApp, downloadInvoicePdf } from "@/lib/pdf-generator"
import Toast from "@/components/Toast/Toast"

const isNativeApp = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.()

export default function InvoicePage({ orderId }: { orderId: string }) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [orderDetails, setOrderDetails] = useState<any>(null)
  const [native, setNative] = useState(false)

  useEffect(() => {
    setNative(isNativeApp())
    ;(async () => {
      const res = await getOrderDetailsApi(orderId)
      if (res?.status === 200) setOrderDetails(res?.data)
      else Toast.error("Could not load this invoice")
    })()
  }, [orderId])

  const handleDownload = async () => {
    const sheet = document.getElementById("invoice-sheet")
    if (!sheet || !orderDetails) return
    if (!canSaveFilesInApp()) {
      Toast.error("Please update the Jonah Jewels app to download invoices, or download it from jonahjewels.com")
      return
    }
    setIsDownloading(true)
    try {
      const r = await downloadInvoicePdf(sheet, `Jonah-Invoice-${invoiceNumber(orderDetails)}.pdf`)
      if (r === "downloaded") Toast.success("Invoice downloaded")
    } catch (error: any) {
      // Closing the share sheet is not an error
      if (!/cancel/i.test(String(error?.message || error))) {
        console.error("Invoice download failed:", error)
        Toast.error("Could not download the invoice. Please try again.")
      }
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream px-4 py-6 md:py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5 print:hidden">
          <div>
            <h1 className="font-besley text-2xl md:text-3xl font-semibold text-ink">Invoice</h1>
            <p className="text-sm text-muted-foreground">{invoiceNumber(orderDetails)}</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            {/* Printing isn't available inside the Android app */}
            {!native && (
              <button
                onClick={() => window.print()}
                disabled={!orderDetails}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-brand text-brand font-semibold text-sm px-4 py-2.5 disabled:opacity-50"
              >
                <Printer className="w-4 h-4" /> Print
              </button>
            )}
            <button
              onClick={handleDownload}
              disabled={!orderDetails || isDownloading}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl bg-gradient-button text-white font-semibold text-sm px-4 py-2.5 shadow-soft disabled:opacity-60"
            >
              <Download className="w-4 h-4" /> {isDownloading ? "Preparing PDF..." : "Download PDF"}
            </button>
          </div>
        </div>

        <InvoiceComponent order={orderDetails} />
      </div>
    </div>
  )
}
