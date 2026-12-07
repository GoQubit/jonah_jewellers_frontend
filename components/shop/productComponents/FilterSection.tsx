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
  resetFilters,
} from "@/redux/Features/filterSlice/filterSlice"
import { IoClose } from "react-icons/io5"
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2"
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

  // Chips for the filters that are currently applied, each removable on its own.
  const labelOf = (opts: any[], val: string, labelKey = "label", valueKey = "value") =>
    opts.find((o) => String(o[valueKey]) === String(val))?.[labelKey] || val
  const activeChips = [
    category && { key: "category", label: labelOf(categoryOptions, category), clear: () => dispatch(setCategory("")) },
    subCategory && { key: "subCategory", label: labelOf(subCategoryData, subCategory, "name", "id"), clear: () => dispatch(setSubCategory("")) },
    occasion && { key: "occasion", label: labelOf(occasionOptions, occasion), clear: () => dispatch(setOccasion("")) },
    targetGender && { key: "shopFor", label: labelOf(shopForOptions, targetGender), clear: () => dispatch(setShopFor("")) },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[]

  return (
    // Same gap (20px) between banner -> metal pills -> filter card.
    <div className="pt-5 relative z-10">
    <div className="wrapper">
      {/* Shop by metal: quick pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 px-1 -mx-1 -my-1">
        {categoryOptions.map((opt) => {
          const active = (category || "") === opt.value
          return (
            <button
              key={opt.value || "all"}
              onClick={() => dispatch(setCategory(opt.value))}
              className={`shrink-0 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                active
                  ? "bg-gradient-wine text-white shadow-[0_2px_8px_-2px_rgba(58,11,22,0.25)]"
                  : "bg-white text-ink border border-gold-100 shadow-soft hover:border-gold-300"
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  opt.value === "GOLD" ? "bg-gradient-to-br from-gold-200 to-gold-600"
                  : opt.value === "SILVER" ? "bg-gradient-to-br from-slate-100 to-slate-400"
                  : opt.value === "DIAMOND" ? "bg-gradient-to-br from-sky-100 to-sky-400"
                  : active ? "bg-gold-300" : "bg-gold-400"
                }`}
              />
              {opt.value ? opt.label : "All Jewellery"}
            </button>
          )
        })}
      </div>

      <div className="mt-5 rounded-3xl bg-white/70 border border-gold-100 p-3 md:p-4 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            <span className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-brand shrink-0">
              <HiOutlineAdjustmentsHorizontal className="w-4 h-4" /> Filters
            </span>
            <GenericDropdown
              options={subCategoryData}
              value={subCategory}
              labelField="name"
              valueField="id"
              onChange={(val) => dispatch(setSubCategory(val))}
              placeholder="Type"
              className="min-w-[150px] flex-shrink-0"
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

          <div className="flex items-center gap-2 relative z-30">
            <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by</span>
            <GenericDropdown
              options={sortOptions}
              value={sortBy}
              onChange={(val) => dispatch(setSortBy(val))}
              className="min-w-[150px]"
              placeholder="Sort by"
            />
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gold-100 flex flex-wrap items-center gap-2">
            {activeChips.map((c) => (
              <button
                key={c.key}
                onClick={c.clear}
                className="jj-fade-up flex items-center gap-1.5 rounded-full bg-gold-50 border border-gold-200 pl-3 pr-2 py-1 text-xs font-semibold text-brand hover:bg-gold-100 transition-colors"
              >
                {c.label}
                <IoClose className="w-3.5 h-3.5" />
              </button>
            ))}
            <button
              onClick={() => dispatch(resetFilters())}
              className="text-xs font-semibold text-wine underline underline-offset-2 ml-1"
            >
              Clear all
            </button>
          </div>
        )}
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
