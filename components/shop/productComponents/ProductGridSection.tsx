"use client"

import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"
import { getAllProductsApi } from "@/lib/api/products/productsApis"
import { useAppSelector } from "@/redux/hooks"
import ProductCardSkeletons from "@/components/skeletons/ProductCardSkeletons"
import { resetFilters } from "@/redux/Features/filterSlice/filterSlice"
import { useAppDispatch } from "@/redux/hooks"
import { BiPackage } from "react-icons/bi"
import { LuPackageSearch } from "react-icons/lu"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

export default function ProductGrid() {
  const [wishlistedItems, setWishlistedItems] = useState<Set<string>>(new Set())
  const [products, setProducts] = useState<any>([])
  const filters = useAppSelector((state) => state.filters)
  const dispatch = useAppDispatch()
  const [isLoadingProducts, setIsLoadingProducts] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  // fetch products 
  const fetchProducts = async (params?: any) => {
    try {
      setIsLoadingProducts(true)
      const res = await getAllProductsApi(params)
      console.log('res', res)
      if (res?.status === 200) {
        setProducts(res.data.results || [])
      }
    } catch (error) {
      console.error("Error: ", error)
      setProducts([])
    } finally {
      setIsLoadingProducts(false)
    }
  }

  useEffect(() => {
    fetchProducts(filters)
  }, [filters])

  const handleAddToCart = (productId: string) => {
    console.log("Added to cart:", productId)
    // Add your cart logic here
  }

  const handleToggleWishlist = (productId: string) => {
    setWishlistedItems((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }

  if (isLoadingProducts) {
    return (
      <div className="py-8">
        <div className="wrapper grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeletons key={i} />
          ))}
        </div>
      </div>
    )
  }

  // Empty state
  if (!isLoadingProducts && products.length === 0) {
    return (
      <div className="wrapper py-16 flex flex-col justify-center items-center text-center">
        <div className="w-20 h-20 rounded-full bg-gold-100 grid place-items-center mb-5">
          <LuPackageSearch className="w-9 h-9 text-brand" />
        </div>
        <h2 className="text-xl md:text-2xl font-besley font-semibold text-ink">No pieces match these filters</h2>
        <p className="text-muted-foreground mt-2 max-w-sm">Try removing a filter, or explore the full collection.</p>
        <button onClick={() => dispatch(resetFilters())} className="jj-btn mt-6 !rounded-full !px-6">
          Show all jewellery
        </button>
      </div>
    )
  }

  return (
    <div className="py-6 md:py-8">
      <div className="wrapper">
        <div className="flex items-baseline justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-ink">{products.length}</span> {products.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
          {products.map((product: any, i: number) => (
            <div key={product._id} className="jj-fade-up" style={{ animationDelay: `${Math.min(i, 11) * 50}ms` }}>
              <ProductCard
                id={product._id}
                name={product.name}
                price={product.price}
                images={product.images}
                stock={product?.stock}
                badge={product?.badge}
                isWishlisted={wishlistedItems.has(product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
