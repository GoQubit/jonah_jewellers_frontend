"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaCircleCheck } from "react-icons/fa6";


const AddToCartToast = ({ show, onClose, customButtonId }: { show: boolean, onClose: Function, customButtonId?: string }) => {

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000); // Hide toast after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [show]);

  // Render on <body>, not inside the product card. While a card animates it
  // has a transform, which makes this "fixed" toast position itself inside
  // the card and stick out past the screen edge, so the whole page briefly
  // widens and the header / bottom bar jump sideways on phones.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return createPortal(
    <div className={`z-[9999999] fixed top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl border border-gold-100 shadow-[0_16px_40px_-12px_rgba(58,11,22,0.3)] transition-all duration-300 opacity-0 ${show ? 'translate-y-[20px] opacity-100' : 'translate-y-[-75px] invisible pointer-events-none'} px-3 py-3 flex gap-3 w-[calc(100vw-2rem)] max-w-[360px] items-center`}>
      <FaCircleCheck size={22} color='#2E8B4E' className={`shrink-0 transition-transform ${show ? 'scale-100' : 'scale-0'}`} />
      <p className='min-w-0 flex-1 text-ink font-semibold text-sm'>Added to cart</p>
      <Link href={'/cart'} className='shrink-0'>
        <button id={customButtonId || 'product-view-cart-button'}
          className='bg-gradient-button flex justify-center items-center px-4 h-[36px] rounded-full font-semibold text-sm text-white'>View Cart</button>
      </Link>

    </div>,
    document.body
  );
};

export default AddToCartToast;
