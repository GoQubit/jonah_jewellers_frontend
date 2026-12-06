"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import GenericDropdown from "@/components/ui/GenericDropdown"
import {
  setCategory,
  setSubCategory,
  setOccasion,
  setShopFor,
  setSortBy,
} from "@/redux/Features/filterSlice/filterSlice"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { getSubCategoriesApi } from "@/lib/api/category/productCategoriesApis"

const categoryOptions = [
  { value: "", label: "All Categories" },
  { value: "GOLD", label: "Gold" },
  { value: "SILVER", label: "Silver" },
  { value: "DIAMOND", label: "Diamond" },
]

const occasionOptions = [
  { value: "", label: "All Occasion" },
  { value: "wedding", label: "Wedding" },
  { value: "party", label: "Party" },
  { value: "casual", label: "Casual" },
  { value: "festival", label: "Festival" },
]

const shopForOptions = [
  { value: "", label: "For All" },
  { value: "FEMALE", label: "Women" },
  { value: "MALE", label: "Men" },
]

const sortOptions = [
  { value: "", label: "All" },
  { value: "newest", label: "Newest First" },
  { value: "popular", label: "Most Popular" },
]

export default function FilterSection() {
  const dispatch = useAppDispatch()
  const { category, subCategory, occasion, targetGender, sortBy } =
    useAppSelector((state) => state.filters)

  const [subCategoryData, setSubCategoryData] = useState<any[]>([])

  const router = useRouter()
  const searchParams = useSearchParams() // snapshot (good for read)
  const pathname = usePathname()

  // -------------------------
  // Helper: update URL using current window.location (avoid stale snapshot)
  // -------------------------
  const updateQueryParams = (key: string, value: string | null) => {
    // use current URLSearchParams from window, not from useSearchParams which could be stale
    const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "")

    if (value && value !== "") {
      params.set(key, value)
    } else {
      params.delete(key)
    }

    const query = params.toString()
    const newUrl = query ? `${pathname}?${query}` : `${pathname}`

    // replace to avoid creating history entry
    router.replace(newUrl, { scroll: false })
  }

  // -------------------------
  // Fetch subcategories
  // -------------------------
  useEffect(() => {
    ;(async () => {
      try {
        const res = await getSubCategoriesApi()
        if (res?.status === 200) {
          setSubCategoryData(res.data.results || [])
        }
      } catch (err) {
        console.error("Failed to load subcategories", err)
      }
    })()
  }, [])

  // -------------------------
  // On mount: read URL params and initialize Redux filters
  // This ensures links like /shop/jewellery?subCategory=1 will populate filters.
  // -------------------------
  useEffect(() => {
    if (!searchParams) return

    const qCategory = searchParams.get("category") || ""
    const qSubCategory = searchParams.get("subCategory") || "" // note: ids are strings in the URL
    const qOccasion = searchParams.get("occasion") || ""
    const qShopFor = searchParams.get("shopFor") || ""
    const qSortBy = searchParams.get("sortBy") || ""

    // Only dispatch if differs from current redux state (avoids redundant dispatch)
    if (qCategory !== (category || "")) dispatch(setCategory(qCategory))
    if (qSubCategory !== (subCategory || "")) dispatch(setSubCategory(qSubCategory))
    if (qOccasion !== (occasion || "")) dispatch(setOccasion(qOccasion))
    if (qShopFor !== (targetGender || "")) dispatch(setShopFor(qShopFor))
    if (qSortBy !== (sortBy || "")) dispatch(setSortBy(qSortBy))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // run once on mount

  // -------------------------
  // Keep URL in sync when Redux filter values change
  // (these effects run when the corresponding redux state changes)
  // -------------------------
  useEffect(() => {
    updateQueryParams("category", category || null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category])

  useEffect(() => {
    updateQueryParams("subCategory", subCategory || null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subCategory])

  useEffect(() => {
    updateQueryParams("occasion", occasion || null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [occasion])

  useEffect(() => {
    updateQueryParams("shopFor", targetGender || null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetGender])

  useEffect(() => {
    updateQueryParams("sortBy", sortBy || null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortBy])

  return (
    <div className="wrapper bg-transparent border-b border-gold-200/70 py-3 md:py-4 relative z-10 mt-6 ">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* --- FILTER SCROLL SECTION --- */}
        <div className="relative">
          <div
            className="flex md:flex-wrap md:justify-start gap-3 md:gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-1"
            style={{
              WebkitOverflowScrolling: "touch",
              overflowY: "visible",
            }}
          >
            <div className="flex flex-nowrap md:flex-wrap gap-3 md:gap-4 relative z-20">
              <GenericDropdown
                options={categoryOptions}
                value={category}
                onChange={(val) => dispatch(setCategory(val))}
                placeholder="Select Category"
                className="min-w-[140px] flex-shrink-0"
              />
              <GenericDropdown
                options={subCategoryData}
                value={subCategory}
                labelField="name"
                valueField="id"
                onChange={(val) => dispatch(setSubCategory(val))}
                placeholder="Select Sub Category"
                className="min-w-[160px] flex-shrink-0"
              />
              <GenericDropdown
                options={occasionOptions}
                value={occasion}
                onChange={(val) => dispatch(setOccasion(val))}
                placeholder="Select Occasion"
                className="min-w-[140px] flex-shrink-0"
              />
              <GenericDropdown
                options={shopForOptions}
                value={targetGender}
                onChange={(val) => dispatch(setShopFor(val))}
                placeholder="Shop For"
                className="min-w-[120px] flex-shrink-0"
              />
            </div>
          </div>
        </div>

        {/* --- SORT DROPDOWN (RIGHT SIDE) --- */}
        <div className="flex items-center justify-start md:justify-end gap-2 mt-2 md:mt-0 relative z-30">
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            Sort By:
          </span>
          <GenericDropdown
            options={sortOptions}
            value={sortBy}
            onChange={(val) => dispatch(setSortBy(val))}
            className="min-w-[140px]"
            placeholder="Sort by"
          />
        </div>
      </div>
    </div>
  )
}

/* ✅ GLOBAL STYLES */
<style jsx global>{`
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`}</style>
