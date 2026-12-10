"use client"

import { useState } from "react"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/buttons/Button"
import { ringSizes } from "@/data/ringSizes"
import Link from "next/link"
import { useSelector } from "react-redux"
import type { RootState } from "@/redux/store"
import CartQuantityStepper from "@/components/cart/CartQuantityStepper"

type ProductDetailsInfo = {
  name: string
  price: number
  metalDetails: any
  productCategory: string
  addToCartHandler?: (ringSize?: string) => void
  hasRingSize?: boolean
  stock?: number
  productId?: string
}
export default function ProductInfo({
  name,
  price,
  metalDetails,
  productCategory,
  addToCartHandler,
  stock,
  productId,
  hasRingSize = false, // 👈 default false
}: ProductDetailsInfo) {
  const [pincode, setPincode] = useState("")
  const [ringSize, setRingSize] = useState("")
  const soldOut = typeof stock === "number" && stock <= 0
  const cartItems = useSelector((state: RootState) => state.cart.items)
  const selectedRing = ringSize ? Number(ringSize) : undefined
  const inCart = !!productId && cartItems.some((i) => i.id === productId && i.ringSize === selectedRing)

  const metalQualityStr =
    productCategory === "GOLD"
      ? `${metalDetails.goldPurity}K Gold |`
      : productCategory === "DIAMOND"
        ? `${metalDetails.stoneWeightInCarat} ct. | ${metalDetails.metalPurity}K Gold |`
        : ""


  return (
    <div className="space-y-6">
      {/* Product Title & Price */}
      <div>
        <div className="mb-2 md:mb-6">
          <p className="jj-eyebrow text-brand mb-1">{productCategory}</p>
          <h1 className="text-2xl md:text-3xl font-besley font-semibold text-ink mb-2">{name}</h1>
          <p className=" text-sm md:text-base font-nunito text-muted-foreground">
            {metalQualityStr} {metalDetails?.grossWeight} Gram
          </p>
        </div>

        <div className="flex items-center gap-3 font-besley">
          <span className="text-2xl md:text-3xl font-semibold text-brand">₹ {price}</span>
        </div>
      </div>

      {/* Ring Size Dropdown — only if hasRingSize is true */}
      {
        hasRingSize && (
          <div className="mt-2 md:mt-4">
            <label className="block text-sm font-semibold text-ink mb-3">
              Select ring size
            </label>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {ringSizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => setRingSize(String(size))}
                  className={`jj-chip shrink-0 min-w-[44px] ${String(ringSize) === String(size) ? "jj-chip-active" : ""}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

      <div className="space-y-8">

        {/* Delivery Section */}
        {/* <div className="mt-4 md:mt-12 max-w-[400px]">
          <h3 className="font-medium text-xl font-barlow text-ink mb-2">
            Estimated Delivery Time
          </h3>
          <div className="flex">
            <Input
              type="number"
              max={6}
              placeholder="Enter 6 digit pin code"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="flex-1 rounded-r-none !w-[300px] !py-4 text-base"
            />
            <Button className="bg-black text-white hover:bg-gray-800 rounded px-3 rounded-l-none">
              Check
            </Button>
          </div>
        </div> */}

        {/* Add to Cart */}
        <div className="mt-6">
          {/* On mobile the action sits in a sticky bar at the bottom, like the app design */}
          <div
            className="fixed md:static bottom-0 left-0 right-0 z-30 bg-cream/95 md:bg-transparent backdrop-blur md:backdrop-blur-0 border-t md:border-0 border-gold-200 px-4 pt-3 md:p-0"
            style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
          >
            {inCart && productId ? (
              <div className="flex items-center gap-3 md:max-w-[360px]">
                <CartQuantityStepper id={productId} ringSize={selectedRing} stock={stock} size="lg" className="flex-1 md:flex-none md:w-[200px]" />
                <Link href="/cart" className="shrink-0 rounded-xl border-[1.5px] border-brand text-brand font-semibold font-nunito px-4 py-3 text-sm">
                  Go to Cart
                </Link>
              </div>
            ) : soldOut ? (
              <Button
                disabled
                variant="brand-solid"
                className="!w-full md:!w-[240px] text-base md:text-lg !py-3.5 opacity-50 cursor-not-allowed"
              >
                Out of Stock
              </Button>
            ) : (
              <Button
                onClick={() => addToCartHandler?.(ringSize)} // 👈 pass ring size
                variant="brand-solid"
                className="!w-full md:!w-[240px] text-base md:text-lg !py-3.5"
              >
                Add To Cart
              </Button>
            )}
            {!soldOut && typeof stock === "number" && stock <= 3 && (
              <p className="mt-2 text-center md:text-left text-xs font-semibold text-brand font-nunito">Only {stock} left</p>
            )}
          </div>


          <p className="text-sm md:text-base font-nunito text-muted-foreground mt-4">
            Any questions? Email us at{" "}
            <a href="mailto:support@jonahjewels.com" className="text-brand font-semibold underline underline-offset-2 break-all">support@jonahjewels.com</a>
          </p>
        </div>
      </div>
    </div>
  )
}
