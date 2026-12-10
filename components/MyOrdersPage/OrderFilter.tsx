"use client"

import { cn } from "@/utils/cn"

// id = backend orderStatus ("" = all)
export const ORDER_FILTERS = [
  { id: "", label: "All" },
  { id: "PLACED", label: "Placed" },
  { id: "SHIPPED", label: "Shipped" },
  { id: "DELIVERED", label: "Delivered" },
  { id: "CANCELLED", label: "Cancelled" },
]

export function OrderFilters({ activeFilter, setActiveFilter }: { activeFilter: string; setActiveFilter: (id: string) => void }) {
  const filters = ORDER_FILTERS
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar py-1 -mx-1 px-1">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => setActiveFilter(filter.id)}
          className={cn("jj-chip shrink-0", activeFilter === filter.id && "jj-chip-active")}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
