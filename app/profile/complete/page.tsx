"use client"
import { Suspense } from "react"
import CreateAccountForm from "@/components/userProfile/UserEditProfile"

export default function Page() {
  return (
    <Suspense fallback={null}>
      <CreateAccountForm mode="complete" />
    </Suspense>
  )
}
