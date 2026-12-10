"use client"

import { useState } from "react"
import Image from "next/image"
import { BiChevronLeft, BiChevronRight, } from "react-icons/bi"
import { IoIosRocket } from "react-icons/io";
import { AiFillTag } from "react-icons/ai"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { PiShoppingCartSimple } from "react-icons/pi"
import AddToCartToast from "@/components/Toast/AddToCartToast";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { addToCart, cartQuantityOf } from "@/redux/Features/cartSlice/cartSlice";
import Toast from "@/components/Toast/Toast";
import CartQuantityStepper from "@/components/cart/CartQuantityStepper";
import { useRouter } from "next/navigation";


interface ProductCardProps {
  id: string
  name: string
  price: number
  originalPrice?: number
  images: string[]
  badge?: "Best Seller" | "New Arrival"
  isWishlisted?: boolean
  onAddToCart?: (id: string) => void
  onToggleWishlist?: (id: string) => void,
  isShowAddToCartBtn?: boolean
  /** Units in stock (from the products API). */
  stock?: number
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  images,
  badge,
  isWishlisted = false,
  stock,
  onAddToCart,
  onToggleWishlist,
  isShowAddToCartBtn = true
}: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showToast, setShowToast] = useState(false);
  const router = useRouter()
  const dispatch = useDispatch()

  const cartItems = useSelector((state: RootState) => state.cart.items)
  const handleAddToCart = () => {
    if (typeof stock === "number") {
      if (stock <= 0) return Toast.error("This piece is out of stock")
      if (cartQuantityOf(cartItems, id) >= stock) {
        return Toast.error(stock === 1 ? "Only 1 in stock - it's already in your cart" : `Only ${stock} in stock - all are in your cart`)
      }
    }
    dispatch(
      addToCart({
        id,
        name,
        price,
        originalPrice,
        image: images[0],
        stock,
      })
    )
    setShowToast(true)
  }

  const closeToast = () => {
    setShowToast(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const formatPrice = (price: number) => {
    return `₹ ${price.toLocaleString()}`
  }

  const pushRouter = (path: string) => {
    router.push(path)
  }

  return (
    <>
      <AddToCartToast show={showToast} onClose={closeToast} customButtonId="blog_view_product_cart" />
      <div className="h-full flex flex-col bg-white rounded-2xl shadow-card overflow-hidden group border border-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-gold-200 hover:shadow-[0_18px_40px_-18px_rgba(58,11,22,0.4)]">
        {/* Image Section */}

        <div
          onClick={() => pushRouter(`/shop/product/${id}`)}
          className="relative aspect-square bg-gold-50 cursor-pointer ">
          {/* Badge */}
          {badge && (
            <div
              className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[11px] font-semibold rounded-full shadow-soft flex gap-1 items-center ${badge === "Best Seller" ? "bg-wine text-gold-300" : "bg-gold-300 text-wine"
                }`}
            >
              {badge === "Best Seller" ? <AiFillTag /> : <IoIosRocket />}
              {badge}
            </div>
          )}

          {/* Product Image */}
          <Image src={images?.[currentImageIndex] || "/placeholder.svg"} alt={name} fill className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1 bg-white/80 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
              >
                <BiChevronLeft className="h-4 w-4 text-muted-foreground" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 bg-white/80 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
              >
                <BiChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            </>
          )}

          {/* Image Indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors duration-200 ${index === currentImageIndex ? "bg-white" : "bg-white/50"
                    }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-3 md:p-4 font-besley flex flex-col flex-1">
          <h3 className="text-sm md:text-lg font-semibold text-ink mb-1 line-clamp-2 font-besley min-h-[2.5em] md:min-h-0">{name}</h3>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm md:text-lg font-bold text-brand font-nunito">{formatPrice(price)}</span>
            {/* {originalPrice && <span className="text-sm text-muted-foreground line-through">{formatPrice(originalPrice)}</span>} */}
          </div>
          
          {
            isShowAddToCartBtn && cartItems.some((i) => i.id === id && i.ringSize === undefined) &&
            <CartQuantityStepper id={id} stock={stock} className="mt-auto w-full" />
          }
          {
            isShowAddToCartBtn && !cartItems.some((i) => i.id === id && i.ringSize === undefined) &&
            cartItems.some((i) => i.id === id) &&
            <button
              onClick={(e) => { e.stopPropagation(); router.push("/cart") }}
              className="mt-auto w-full flex items-center justify-center gap-1.5 bg-gold-50 border-[1.5px] border-brand text-brand text-xs md:text-sm font-semibold py-2 md:py-2.5 px-3 rounded-xl font-nunito"
            >
              <PiShoppingCartSimple className="w-4 h-4" /> In cart ({cartQuantityOf(cartItems, id)}) · View
            </button>
          }
          {
            isShowAddToCartBtn && !cartItems.some((i) => i.id === id) &&
            <button
              onClick={handleAddToCart}
              className="mt-auto w-full flex items-center justify-center gap-1.5 bg-white border-[1.5px] border-brand text-brand hover:bg-gradient-button hover:text-white hover:border-transparent text-xs md:text-sm font-semibold py-2 md:py-2.5 px-3 rounded-xl transition-all duration-300 font-nunito active:scale-[0.97]"
            >
              <PiShoppingCartSimple className="w-4 h-4" /> Add to Cart
            </button>
          }
        </div>
      </div>
    </>
  )
}
