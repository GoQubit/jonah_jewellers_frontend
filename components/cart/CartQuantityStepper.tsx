"use client"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "@/redux/store"
import { cartQuantityOf, removeFromCart, updateQuantity } from "@/redux/Features/cartSlice/cartSlice"
import Toast from "@/components/Toast/Toast"
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi"
import { cn } from "@/utils/cn"

type Props = {
  id: string
  ringSize?: number
  /** Units in stock; + stops here. */
  stock?: number
  size?: "sm" | "lg"
  className?: string
}

/**
 * "− qty +" control for an item already in the cart. Shown in place of the
 * Add to Cart button on product cards and the product page. "−" at 1 removes it.
 */
export default function CartQuantityStepper({ id, ringSize, stock, size = "sm", className }: Props) {
  const dispatch = useDispatch()
  const items = useSelector((state: RootState) => state.cart.items)
  const item = items.find((i) => i.id === id && i.ringSize === ringSize)
  if (!item) return null

  const limit = typeof stock === "number" ? stock : item.stock
  const atMax = typeof limit === "number" && cartQuantityOf(items, id) >= limit

  const dec = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (item.quantity <= 1) {
      dispatch(removeFromCart({ id, ringSize }))
      Toast.success("Removed from cart")
    } else {
      dispatch(updateQuantity({ id, ringSize, quantity: item.quantity - 1 }))
    }
  }
  const inc = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (atMax) {
      Toast.error(`Only ${limit} in stock`)
      return
    }
    dispatch(updateQuantity({ id, ringSize, quantity: item.quantity + 1 }))
  }

  const lg = size === "lg"
  const btn = cn(
    "grid place-items-center rounded-full text-white transition active:scale-90",
    lg ? "w-10 h-10" : "w-8 h-8"
  )

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-xl bg-gradient-button font-nunito shadow-soft",
        lg ? "px-2 py-1.5" : "px-1 py-1",
        className
      )}
      onClick={(e) => e.stopPropagation()}
      aria-label="Quantity in cart"
    >
      <button type="button" onClick={dec} className={btn} aria-label={item.quantity <= 1 ? "Remove from cart" : "Decrease quantity"}>
        {item.quantity <= 1 ? <FiTrash2 className={lg ? "w-4 h-4" : "w-3.5 h-3.5"} /> : <FiMinus className={lg ? "w-5 h-5" : "w-4 h-4"} />}
      </button>
      <div className="flex flex-col items-center leading-tight text-white">
        <span className={cn("font-bold", lg ? "text-lg" : "text-sm")}>{item.quantity}</span>
        <span className={cn("text-white/80", lg ? "text-[11px]" : "text-[10px]")}>in cart</span>
      </div>
      <button
        type="button"
        onClick={inc}
        className={cn(btn, atMax && "opacity-40")}
        aria-disabled={atMax}
        aria-label="Increase quantity"
      >
        <FiPlus className={lg ? "w-5 h-5" : "w-4 h-4"} />
      </button>
    </div>
  )
}
