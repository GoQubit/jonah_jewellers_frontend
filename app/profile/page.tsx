"use client"
import { Suspense, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import ProfileOverview from "@/components/userProfile/ProfileOverview"
import { isProfileComplete } from "@/utils/profile"

function ProfileRouter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const user = useSelector((state: RootState) => state.user)
  const complete = isProfileComplete(user)

  // Old links: /profile?profile=edit and /profile?redirect=... (new user)
  const legacyEdit = searchParams.get("profile") === "edit"
  const redirect = searchParams.get("redirect")

  useEffect(() => {
    if (!complete) {
      router.replace(`/profile/complete?redirect=${encodeURIComponent(redirect || "/")}`)
    } else if (legacyEdit) {
      router.replace("/profile/edit")
    }
  }, [complete, legacyEdit, redirect, router])

  if (!complete || legacyEdit) return null
  return <ProfileOverview />
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ProfileRouter />
    </Suspense>
  )
}
