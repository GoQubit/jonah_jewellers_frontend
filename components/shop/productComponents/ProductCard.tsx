"use client"

import { useState } from "react"
import Image from "next/image"
import { BiChevronLeft, BiChevronRight, } from "react-icons/bi"
import { IoIosRocket } from "react-icons/io";
import { AiFillTag } from "react-icons/ai"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import AddToCartToast from "@/components/Toast/AddToCartToast";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/Features/cartSlice/cartSlice";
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
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  images,
  badge,
  isWishlisted = false,
  onAddToCart,
  onToggleWishlist,
  isShowAddToCartBtn = true
}: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showToast, setShowToast] = useState(false);
  const router = useRouter()
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id,
        name,
        price,
        originalPrice,
        image: images[0],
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
      <div className="bg-white rounded-2xl shadow-card overflow-hidden group">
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
          <Image src={images?.[currentImageIndex] || "/placeholder.svg"} alt={name} fill className="object-cover" />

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
        <div className="p-3 md:p-4 font-besley">
          <h3 className="text-base md:text-lg font-semibold text-ink mb-1 line-clamp-2 font-besley">{name}</h3>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-base md:text-lg font-semibold text-brand font-nunito">{formatPrice(price)}</span>
            {/* {originalPrice && <span className="text-sm text-muted-foreground line-through">{formatPrice(originalPrice)}</span>} */}
          </div>
          
          {
            isShowAddToCartBtn &&
            <button
              onClick={handleAddToCart}
              className="w-full bg-white border-[1.5px] border-brand text-brand hover:bg-brand hover:text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors duration-200 font-nunito "
            >
              Add to Cart
            </button>
          }
        </div>
      </div>
    </>
  )
}
