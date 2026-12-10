import { loadRazorpayScript } from "./loadRazorpayScript"
import { verifyRazorpayPaymentApi } from "@/lib/api/payment/paymentApis"

export interface AutopaySetupResponse {
  keyId: string
  customerId: string
  recurring?: string
  razorpayOrder: { id: string; amount: number; currency?: string; notes?: Record<string, string> }
}

interface Prefill {
  name?: string
  email?: string
  contact?: string
}

export type AutopayCheckoutResult =
  | { status: "success" }
  | { status: "verify_failed"; message?: string }
  | { status: "failed"; message?: string }
  | { status: "dismissed" }
  | { status: "script_error" }

/**
 * Opens Razorpay Checkout for a UPI Autopay mandate (recurring payment).
 * The customer pays the current instalment and approves the mandate in their
 * UPI app in one step. Resolves once the flow ends.
 */
export async function openAutopayCheckout(
  setup: AutopaySetupResponse,
  prefill: Prefill,
  description: string
): Promise<AutopayCheckoutResult> {
  const loaded = await loadRazorpayScript()
  if (!loaded) return { status: "script_error" }

  return new Promise((resolve) => {
    let settled = false
    const done = (r: AutopayCheckoutResult) => {
      if (!settled) {
        settled = true
        resolve(r)
      }
    }

    const options: any = {
      key: setup.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      order_id: setup.razorpayOrder.id,
      customer_id: setup.customerId,
      recurring: setup.recurring || "1",
      amount: setup.razorpayOrder.amount,
      currency: setup.razorpayOrder.currency || "INR",
      name: "Jonah Jewels",
      description,
      prefill,
      notes: setup.razorpayOrder.notes || {},
      theme: { color: "#A8741F" },
      // Lets UPI apps open from inside the Android app WebView.
      webview_intent: true,
      handler: async (response: any) => {
        try {
          const res = await verifyRazorpayPaymentApi({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          })
          if (res?.status === 200 && res.data?.success) done({ status: "success" })
          else done({ status: "verify_failed", message: res?.data?.message })
        } catch {
          done({ status: "verify_failed" })
        }
      },
      modal: { ondismiss: () => done({ status: "dismissed" }) },
    }

    const rzp = new (window as any).Razorpay(options)
    rzp.on("payment.failed", (resp: any) =>
      done({ status: "failed", message: resp?.error?.description })
    )
    rzp.open()
  })
}
