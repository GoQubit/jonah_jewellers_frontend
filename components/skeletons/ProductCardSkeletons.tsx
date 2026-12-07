import React from 'react'

const ProductCardSkeletons = () => {
  return (
    <div className="rounded-2xl overflow-hidden border border-gold-100 bg-white shadow-card animate-pulse">
      <div className="bg-gold-100 aspect-square w-full" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gold-100 rounded w-3/4" />
        <div className="h-3 bg-gold-100 rounded w-1/2" />
        <div className="h-3 bg-gold-100 rounded w-full" />
        <div className="h-3 bg-gold-100 rounded w-2/3" />
      </div>
    </div>
  )
}

export default ProductCardSkeletons