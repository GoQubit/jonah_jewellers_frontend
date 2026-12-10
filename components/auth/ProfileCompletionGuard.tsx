"use client"
import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import useIsAuth from "@/hooks/useIsAuth"
import { isProfileComplete } from "@/utils/profile"

// Pages a logged-in user may open before finishing their profile.
const ALLOWED = [
  /^\/profile\/complete/,
  /^\/login/,
  /^\/signup/,
  /^\/admin/,
  /^\/privacy-policy/,
  /^\/terms-and-conditions/,
  /^\/refund-policy/,
  /^\/shipping-policy/,
  /^\/help-and-support/,
]

/** New users (phone verified, details missing) are sent to /profile/complete first. */
export default function ProfileCompletionGuard({ children }: { children: React.ReactNode }) {
  const isAuth = useIsAuth()
  const user = useSelector((state: RootState) => state.user)
  const pathname = usePathname()
  const router = useRouter()

  const mustComplete =
    !!isAuth && !!user?.id && user.role !== "ADMIN" && !isProfileComplete(user) &&
    !ALLOWED.some((r) => r.test(pathname))

  useEffect(() => {
    if (mustComplete) {
      const back = pathname === "/profile" ? "/" : pathname
      router.replace(`/profile/complete?redirect=${encodeURIComponent(back)}`)
    }
  }, [mustComplete, pathname, router])

  // Don't mount the page meanwhile: pages that update their own URL on load
  // (e.g. shop filters) would otherwise cancel this redirect.
  if (mustComplete) {
    return (
      <div className="min-h-[60vh] grid place-items-center">
        <div className="w-8 h-8 rounded-full border-2 border-gold-200 border-t-brand animate-spin" />
      </div>
    )
  }
  return <>{children}</>
}
