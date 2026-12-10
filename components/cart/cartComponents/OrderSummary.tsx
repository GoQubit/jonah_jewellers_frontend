"use client"
import { isCartItemUnavailable } from "@/redux/Features/cartSlice/cartSlice"

import { Button } from "@/components/ui/buttons/Button"
import Checkbox from "@/components/ui/Checkbox"
import { useState, useMemo } from "react"
import { RootState } from "@/redux/store"
import { useSelector } from "react-redux"
import { useRouter, usePathname } from "next/navigation"
import useIsAuth from "@/hooks/useIsAuth"


type OrderSummaryProps = {
  nextStep?: () => void
  setUseWalletCash: Function
  useWalletCash: boolean
  walletCash?: number
}

export function OrderSummary({
  nextStep,
  setUseWalletCash,
  useWalletCash,
  walletCash = 0
}: OrderSummaryProps) {
  const router = useRouter()
  const pathname = usePathname()

  // 🧠 Get user from Redux or any auth context
  const isAuth = useIsAuth()
  const { items } = useSelector((state: RootState) => state.cart)
  const hasUnavailable = items.some((i) => isCartItemUnavailable(items, i))


  // 🔹 Calculate cart total
  const total = useMemo(() => {
    return items.reduce((acc, item) => acc + (item.price ?? 0) * (item.quantity ?? 1), 0)
  }, [items])

  // 🔹 Cart total (no promo codes for now)
  const discountedTotal = useMemo(() => {
    return total
  }, [total])

  // 🔹 GST is on the jewellery price. The wallet is just a way to pay,
  //    so it comes off the final total (same as the backend).
  const gstAmount = useMemo(() => Math.round(discountedTotal * 0.03 * 100) / 100, [discountedTotal])
  const orderTotal = discountedTotal + gstAmount
  const walletApplied = useWalletCash ? Math.min(walletCash, orderTotal) : 0
  const payableAmount = Math.max(0, Math.round((orderTotal - walletApplied) * 100) / 100)

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
      .format(price)
      .replace("₹", "₹ ")

  // ✅ Handle Place Order
  const handlePlaceOrder = () => {
    // 🧾 Check if user is logged in
    if (!isAuth) {
      // save current page for redirect
      const redirectUrl = encodeURIComponent(pathname)
      router.push(`/login?redirect=${redirectUrl}`)
      return
    }

    // 🛒 Proceed to next step if logged in
    if (nextStep) nextStep()
  }


  return (
    <>
      <div className="bg-[#F8F8F8] rounded-lg shadow-sm">
        <div className="p-3 md:p-6 border-b border-gold-100">
          <h2 className="text-lg font-normal text-[#585858]">Order Summary</h2>
        </div>

        <div className="p-3 md:p-6 space-y-4">
          <div className="flex items-center justify-between font-nunito">
            <span className="text-[#585858]">
              Total ({items.length} Item{items.length > 1 ? "s" : ""})
            </span>
            <span className="font-medium">{formatPrice(total)}</span>
          </div>

          <p className="text-xs text-muted-foreground">
            Tax included and shipping calculated at checkout
          </p>


          {/* Wallet Checkbox */}
          {
            isAuth && walletCash > 0 &&
            <div className="flex items-center space-x-2 py-2 font-nunito">
              <Checkbox
                id="wallet-cash"
                checked={useWalletCash}
                onCheckedChange={(checked) => setUseWalletCash(checked === true)}
              />
              <label
                htmlFor="wallet-cash"
                className=" text-sm md:text-base text-gray-700 cursor-pointer"
              >
                Use wallet cash (Available: {formatPrice(walletCash)})
              </label>
            </div>
          }

          {/* Payable rows */}
          <div className="border-t pt-4 font-nunito">
            <div className="flex items-center justify-between mb-4">
              <span className="text-base font-normal">Total Cart Amount</span>
              <span className="text-lg font-medium">{formatPrice(discountedTotal)}</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-base font-normal">GST (3%):</span>
              <span className="text-lg font-medium">₹{gstAmount.toFixed(2)}</span>
            </div>
            {useWalletCash && walletApplied > 0 && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-base font-normal">Order Total</span>
                  <span className="text-lg font-medium">₹{orderTotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-4 text-green-700">
                  <span className="text-base font-normal">Paid from wallet</span>
                  <span className="text-lg font-medium">- ₹{walletApplied.toFixed(2)}</span>
                </div>
              </>
            )}
            <div className="flex items-center justify-between mb-4 border-t border-gold-100 pt-4">
              <span className="text-base font-semibold">Total Payable</span>
              <span className="text-lg font-semibold">₹{payableAmount.toFixed(2)}</span>
            </div>
            {useWalletCash && walletApplied > 0 && (
              <p className="-mt-2 mb-4 text-xs text-muted-foreground">
                {payableAmount === 0
                  ? "Fully paid from your kitty wallet. No online payment needed."
                  : `₹${walletApplied.toFixed(2)} from your kitty wallet, the rest online.`}
              </p>
            )}

            {hasUnavailable && (
              <p className="mb-3 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
                Some pieces are out of stock or more than available. Update your cart to continue.
              </p>
            )}
            <Button
              variant="brand-solid"
              className="w-full !text-lg !font-nunito !p-2 md:!p-3 disabled:opacity-50"
              onClick={handlePlaceOrder}
              disabled={hasUnavailable || items.length === 0}
            >
              {isAuth ? "Place Order" : "Login to Continue"}
            </Button>
          </div>

          <div className="text-sm text-[#585858] font-nunito">
            <p>Any questions? Email us at <a href="mailto:support@jonahjewels.com" className="text-brand font-semibold underline underline-offset-2 break-all">support@jonahjewels.com</a></p>
          </div>
        </div>
      </div>

    </>
  )
}
