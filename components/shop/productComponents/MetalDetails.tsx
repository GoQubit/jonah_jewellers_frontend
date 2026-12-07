import React from 'react'
import { BsPatchCheckFill } from 'react-icons/bs'

type Stat = { label: string; value: React.ReactNode }

// Show text like "WHITE" or "YELLOW" as "White" / "Yellow".
const nice = (v: any) =>
  typeof v === 'string' && v === v.toUpperCase() && v.length > 2
    ? v.charAt(0) + v.slice(1).toLowerCase()
    : v ?? '—'

const hallmark = (yes: boolean) =>
  yes ? (
    <span className="inline-flex items-center gap-1.5 text-emerald-700">
      <BsPatchCheckFill className="text-base" /> Yes
    </span>
  ) : (
    'No'
  )

const statsFor = (productCategory: string, m: any): Stat[] => {
  if (!m) return []
  if (productCategory === 'GOLD')
    return [
      { label: 'Color', value: nice(m.color) },
      { label: 'Purity', value: `${m.goldPurity}K` },
      { label: 'Gross Weight', value: `${m.grossWeight} g` },
      { label: 'Net Weight', value: `${m.netWeight} g` },
      { label: 'Hallmarked', value: hallmark(m.hallmarked) },
    ]
  if (productCategory === 'DIAMOND')
    return [
      { label: 'Stone Weight (Carat)', value: `${m.stoneWeightInCarat} ct` },
      { label: 'Stone Weight (Grams)', value: `${m.stoneWeightInGrams} g` },
      { label: 'Color', value: nice(m.color) },
      { label: 'Clarity Grade', value: m.clarityGrade },
      { label: 'No. of Diamonds', value: m.noOfDiamonds },
      { label: 'Metal Used', value: nice(m.metalUsed) },
      { label: 'Metal Purity', value: `${m.metalPurity}K` },
      { label: 'Metal Weight', value: `${m.metalWeight} g` },
      { label: 'Gross Weight', value: `${m.grossWeight} g` },
    ]
  if (productCategory === 'SILVER')
    return [
      { label: 'Purity Grade', value: m.silverPurityGrade },
      { label: 'Color', value: nice(m.color) },
      { label: 'Gross Weight', value: `${m.grossWeight} g` },
      { label: 'Net Weight', value: `${m.netWeight} g` },
      { label: 'Hallmarked', value: hallmark(m.hallmarked) },
    ]
  return []
}

const MetalDetails = ({ productCategory, metalDetails, animate = true }: { productCategory: string; metalDetails: any; animate?: boolean }) => {
  const stats = statsFor(productCategory, metalDetails)
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`group rounded-2xl bg-gradient-to-br from-gold-50 to-white border border-gold-100 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-[0_8px_20px_-10px_rgba(168,116,31,0.45)] ${animate ? 'jj-fade-up' : ''}`}
          style={animate ? { animationDelay: `${80 + i * 60}ms` } : undefined}
        >
          <div className="font-besley font-semibold text-lg md:text-xl text-ink leading-tight">{s.value}</div>
          <div className="mt-1 text-xs md:text-sm font-nunito text-muted-foreground">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

export default MetalDetails
