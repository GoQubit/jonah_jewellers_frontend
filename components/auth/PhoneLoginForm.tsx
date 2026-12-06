"use client"
import * as React from "react"
import { Input } from "../ui/Input"
import { Button } from "../ui/buttons/Button"
import Toast from "../Toast/Toast"
import Link from "next/link"
import { sendOtpApi } from "@/lib/api/auth/authApis"


// Consent to the Privacy Policy & Terms is collected once, from new users,
// on the Create Your Account form (see UserEditProfile). Returning users log
// in with just their phone number and OTP.
interface FormType {
  phone: string;
}

export default function PhoneLoginForm({ nextStep }: { nextStep: Function }) {
  const [sending, setSending] = React.useState(false)

  const [form, setForm] = React.useState<FormType>({
    phone: '',
  })

  const field = {
    value: form.phone,
    onChange: (val: string) => {
      setForm((prev) => ({ ...prev, phone: val }))
    },
  }


  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      setSending(true)
      const res = await sendOtpApi({ mobileNumber: form.phone })
      if (res?.status === 200) {
        localStorage.setItem("phonenumber", form.phone);
        Toast.success(res.data.message)
        nextStep()
      }
    } catch (error) {
      console.error(error)
    } finally {
      setSending(false)
    }
  }


  return (
    <div className="">
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Phone Number*
          </label>
          <div className=" w-full flex items-stretch gap-3">
            <div
              aria-hidden="true"
              className="flex w-[64px] shrink-0 items-center justify-center rounded-xl border-[1.5px] border-gold-200 bg-white text-sm font-semibold text-ink"
            >
              +91
            </div>

            <Input
              id="phone"
              placeholder="Enter your phone number"
              inputMode="numeric"
              autoComplete="tel-national"
              autoFocus
              value={field.value}
              onChange={(e) => field.onChange(e.target.value.replace(/\D/g, "").slice(0, 10))}
              className="!p-4 w-full !rounded-xl !border-[1.5px] !border-gold-200 focus:!border-brand bg-white placeholder:text-[#CACACA] "
            />

          </div>
        </div>

        <Button
          type="submit"
          variant="brand-solid"
          disabled={!form.phone || form.phone.length !== 10 || sending}
          className=" w-full disabled:opacity-60"
        >
          {sending ? "Sending..." : "Send OTP"}
        </Button>

        {/* <Link href='/signup' className="text-center text-sm text-muted-foreground">
          Don’t have an account?  Sign In
        </Link> */}
      </form>
    </div>
  )
}
