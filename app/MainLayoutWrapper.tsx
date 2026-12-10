"use client"
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import ProfileCompletionGuard from '@/components/auth/ProfileCompletionGuard';
import { usePathname } from 'next/navigation';
import React from 'react'
import { ToastContainer } from 'react-toastify'

const excludeHeaderPathRegex = [
  /^\/cart?$/,
  /^\/admin.*?$/,
  /^\/orders.*?$/,
  /^\/profile(\/.*)?$/,
  /^\/payment?$/,
  /^\/login?$/,
  /^\/help-and-support?$/,
  /^\/kitty-dashboard.*?$/,
  /^\/seller-dashboard.*?$/,
  /^\/gold-wallet.*?$/,
]
const excludeFooterPathRegex = [/^\/admin.*?$/]
// Mobile bottom navigation is hidden on admin, auth, checkout/payment flows
// and the product page (which has its own add-to-cart actions).
const excludeBottomNavPathRegex = [
  /^\/admin.*?$/,
  /^\/login.*?$/,
  /^\/signup.*?$/,
  /^\/cart.*?$/,
  /^\/checkout.*?$/,
  /^\/payment.*?$/,
  /^\/shop\/product.*?$/,
  /^\/profile\/(complete|edit).*$/,
]

const MainLayoutWrapper = ({ children }: { children: any }) => {
  const pathname = usePathname();

  // Add all routes where you DON'T want the default header
  // const hideHeaderRoutes = ['/cart', "/orders", "/profile", "/seller-dashboard", '/admin'];

  // const shouldHideHeader = hideHeaderRoutes.some((path) =>
  //   pathname.startsWith(path)
  // );

  const isHeaderExcluded = excludeHeaderPathRegex.find(pattern => pathname.match(pattern))

  const showBottomNav = !excludeBottomNavPathRegex.find(pattern => pathname.match(pattern))

  return (
    <div className={`min-h-screen flex flex-col ${showBottomNav ? 'pb-[calc(64px+env(safe-area-inset-bottom))] md:pb-0' : ''}`}>

      {
        !isHeaderExcluded &&
        <Header />
      }

      {/* {!shouldHideHeader && <Header />} */}

      {/* The header (when shown) is position:fixed and pads itself with
          env(safe-area-inset-top) internally, so it grows taller on phones
          with a status bar/notch. Add that same inset to the content's
          top offset so nothing gets tucked underneath it - on excluded-header
          pages this still reserves just the safe-area so THEIR own header
          (CustomPageHeader / CartHeader etc.) isn't hidden under the status
          bar either. */}
      <main className="flex-grow "
        style={{
          paddingTop: isHeaderExcluded
            ? 'env(safe-area-inset-top)'
            : 'calc(80px + env(safe-area-inset-top))'
        }}
      >
        <ToastContainer style={{ zIndex: "9999999" }} />
        <ProfileCompletionGuard>{children}</ProfileCompletionGuard>
      </main>

      {
        !excludeFooterPathRegex.find(pattern => pathname.match(pattern)) &&
        <Footer />
      }

      {showBottomNav && <BottomNav />}
    </div>
  )
}

export default MainLayoutWrapper