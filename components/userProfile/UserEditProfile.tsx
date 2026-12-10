"use client"

import type React from "react"

import { useMemo, useState } from "react"
import Toast from "../Toast/Toast"
import { Button } from "../ui/buttons/Button"
import { TbUserFilled } from "react-icons/tb";
import { IoChevronDownOutline, IoLocationSharp } from "react-icons/io5"
import DownArrow from "../ui/DownArrow"
import { BiDownArrow } from "react-icons/bi"
import { BsArrowDown } from "react-icons/bs"
import { registerUserApi } from "@/lib/api/auth/authApis"
import { INDIAN_STATES } from "@/data/indianStateData"
import { setUserProfile } from "@/redux/Features/userSlice/userSlice"
import { useDispatch, useSelector } from "react-redux"
import { useRouter, useSearchParams } from "next/navigation"
import { RootState } from "@/redux/store"
import RadioButton from "../ui/RadioButton"
import Checkbox from "../ui/Checkbox"
import useLogout from "@/hooks/useLogout"


type FormData = {
  firstName: string
  lastName: string
  phone: string
  email: string
  gender: string
  addressLine: string
  city: string
  state: string
  pin: string
  role: "BUYER" | "SELLER" | any
}

type Errors = Partial<Record<keyof FormData, string>>

const buildPayload = (form: FormData) => {
  return {
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    address: {
      line1: form.addressLine,
      city: form.city,
      state: form.state,
      pinCode: Number(form.pin),
    },
    role: form.role,
    gender: form.gender,
    email: form.email,
  }
}

// Basic validators
const required = (v: string, msg = "This field is required") => (v?.trim() ? "" : msg)
const onlyLetters = (v: string) => (/^[a-zA-Z\s'-]+$/.test(v) ? "" : "Only letters are allowed")
const isEmail = (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email")
const isPhoneIN = (v: string) => (/^\d{10}$/.test(v) ? "" : "Enter 10-digit mobile number")
const isPinIN = (v: string) => (/^\d{6}$/.test(v) ? "" : "Enter 6-digit PIN code")

export default function CreateAccountForm({ mode }: { mode?: "edit" | "complete" } = {}) {
  const user = useSelector((state: RootState) => state.user)
  const phonenumber = (typeof window !== "undefined" && localStorage.getItem('phonenumber')) || ''
  const logout = useLogout()
  const [form, setForm] = useState<FormData>({
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    phone: phonenumber || user.mobileNumber || "",
    email: user?.email || "",
    gender: user?.gender || "",
    addressLine: user?.address?.line1 || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    pin: user?.address?.pinCode ? String(user.address.pinCode) : "",
    role: user?.role || "BUYER",
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submitting, setSubmitting] = useState(false)
  const searchParams = useSearchParams()
  const isEdit = mode === "edit" || (mode !== "complete" && searchParams.get('profile') === 'edit')
  const dispatch = useDispatch()
  const router = useRouter()

  // Get redirect target from URL
  const redirect = searchParams.get("redirect") || "/"

  // validate form field
  const validateField = (name: keyof FormData, value: string): string => {
    switch (name) {
      case "firstName":
        return required(value) || onlyLetters(value)
      case "lastName":
        return "" // optional
        // return required(value) || onlyLetters(value)
      case "phone":
        return required(value) || isPhoneIN(value)
      case "email":
        return "" // optional
      //   return required(value) || isEmail(value)
      case "gender":
        return "" // optional
      case "addressLine":
        return "" // optional
        // return required(value)
      case "city":
        return required(value) || onlyLetters(value)
      case "state":
        return required(value)
      case "pin":
        return required(value) || isPinIN(value)
      case "role":
        return required(value)
      default:
        return ""
    }
  }

  const validateAll = (): Errors => {
    const out: Errors = {}
      ; (Object.keys(form) as (keyof FormData)[]).forEach((k) => {
        const e = validateField(k, form[k])
        if (e) out[k] = e
      })
    return out
  }

  const isValid = useMemo(() => Object.keys(validateAll()).length === 0, [form])
  // New users accept the Privacy Policy & Terms here, once (moved from the login screen).
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const needsConsent = !isEdit

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target as { name: keyof FormData; value: string }
    const next = name === "phone" || name === "pin" ? value.replace(/[^\d]/g, "") : value
    setForm((f) => ({ ...f, [name]: next }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, next) }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name } = e.target as { name: keyof FormData }
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, form[name]) }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next = validateAll()
    setErrors(next)
    setTouched(Object.keys(form).reduce((acc, k) => ({ ...acc, [k]: true }), {} as Record<string, boolean>))

    if (Object.keys(next).length > 0) return
    if (needsConsent && !acceptedTerms) {
      Toast.error('Please accept the Privacy Policy and Terms & Conditions')
      return
    }

    setSubmitting(true)
    try {
      const payload = buildPayload(form)
      const res = await registerUserApi(payload)

      if (res?.status === 200) {
        dispatch(setUserProfile(res.data.user)) // store user in redux
        if (isEdit) {
          Toast.success('Profile updated')
          router.push('/profile')
        } else {
          Toast.success('Welcome to Jonah Jewels!')
          router.replace(redirect) //  back to where the user was going
        }
      }
    } catch {
      Toast.error('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const labelCls = "mb-1 block font-nunito font-normal text-base"
  const inputBase =
    "block w-full rounded-md border focus:border-brand bg-white px-3 py-4 text-sm placeholder:text-gray-400 outline-none  "
  const helpCls = "mt-1 text-xs text-red-600"

  return (
    <form noValidate onSubmit={onSubmit} className="max-w-[600px] mx-auto flex flex-col gap-6 pt-6 pb-10 md:py-12 px-4">

      {isEdit ? (
        <div className="flex flex-col gap-1 text-center mb-2">
          <h1 className="text-2xl font-besley font-semibold text-ink">Edit your details</h1>
          <p className="font-nunito text-muted-foreground text-sm">Keep your details up to date for orders, kitty and gold.</p>
        </div>
      ) : (
        <div className="rounded-3xl bg-gradient-wine text-white p-5 md:p-6 shadow-card relative overflow-hidden">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-gold-200 font-nunito">
            ONE LAST STEP
          </span>
          <h1 className="mt-3 text-2xl md:text-3xl font-besley font-semibold">Complete your profile</h1>
          <p className="mt-1 font-nunito text-sm text-white/75 leading-relaxed">
            Add your name and city to finish setting up your Jonah account. It takes less than a minute.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs font-nunito text-white/70">
            <span className="h-1.5 w-8 rounded-full bg-gold-300" />
            <span className="h-1.5 w-8 rounded-full bg-gold-300" />
            <span>Phone verified · Details</span>
          </div>
        </div>
      )}

      {/* Personal Information */}
      <section aria-labelledby="pi" className="flex flex-col gap-4">
        <h2 id="pi" className="text-lg font-medium flex gap-2 items-center font-nunito">
          <TbUserFilled />
          Personal Information
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="firstName">
              First Name*
            </label>
            <input
              id="firstName"
              name="firstName"
              className={inputBase}
              placeholder="First Name"
              value={form.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.firstName}
            />
            {touched.firstName && errors.firstName && <p className={helpCls}>{errors.firstName}</p>}
          </div>

          <div>
            <label className={labelCls} htmlFor="lastName">
              Last Name (optional)
            </label>
            <input
              id="lastName"
              name="lastName"
              className={inputBase}
              placeholder="Last Name"
              value={form.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.lastName}
            />
            {touched.lastName && errors.lastName && <p className={helpCls}>{errors.lastName}</p>}
          </div>
        </div>

        <div>
          <label className={labelCls} htmlFor="phone">
            Phone Number*
          </label>
          <div className="flex">
            <span className="inline-flex items-center rounded-l-md border border-r-0 border-gray-300 bg-cream px-3 text-sm text-gray-700">
              +91
            </span>
            <input
              id="phone"
              name="phone"
              inputMode="numeric"
              pattern="\d*"
              maxLength={10}
              className={`${inputBase} rounded-l-none`}
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.phone}
              disabled={true}
            />
          </div>
          {touched.phone && errors.phone && <p className={helpCls}>{errors.phone}</p>}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="email">
              Email Address (optional)
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={inputBase}
              placeholder="Enter your Email Address"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.email}
            />
            {touched.email && errors.email && <p className={helpCls}>{errors.email}</p>}
          </div>


          <div>
            <label className={labelCls} htmlFor="gender">
              Gender
            </label>
            <div className="relative">
              <select
                id="gender"
                name="gender"
                className={`${inputBase} appearance-none`}
                value={form.gender}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="">Select Gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
                <option value="PREFER_NOT_TO_SAY" >Prefer not to say</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <IoChevronDownOutline />
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className={labelCls}>User Role*</label>
          <div className="flex gap-6">
            <RadioButton
              name="role"
              value="BUYER"
              checked={form.role === "BUYER"}
              label="Buyer"
              onChange={(val) => handleChange({ target: { name: "role", value: val } } as any)}
              onBlur={() => handleBlur({ target: { name: "role" } } as any)}
              disabled={isEdit}
            />
            <RadioButton
              name="role"
              value="SELLER"
              checked={form.role === "SELLER"}
              label="Seller"
              onChange={(val) => handleChange({ target: { name: "role", value: val } } as any)}
              onBlur={() => handleBlur({ target: { name: "role" } } as any)}
              disabled={isEdit}
            />
          </div>
          {touched.role && errors.role && <p className={helpCls}>{errors.role}</p>}
        </div>

      </section>

      {/* Address */}
      <section aria-labelledby="addr" className="flex flex-col gap-4">
        <h2 id="addr" className="text-lg font-medium flex gap-2 items-center font-nunito ">
          <IoLocationSharp />
          Address
        </h2>

        {/* Address line is now optional and hidden from the UI.
            We keep it in the form state/payload for backward compatibility,
            but do not show or validate it as a required field. */}
        {/*
        <div>
          <label className={labelCls} htmlFor="addressLine">
            House Number / Building Name/ Area / Colony*
          </label>
          <input
            id="addressLine"
            name="addressLine"
            className={inputBase}
            placeholder="Enter Address"
            value={form.addressLine}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!errors.addressLine}
          />
          {touched.addressLine && errors.addressLine && <p className={helpCls}>{errors.addressLine}</p>}
        </div>
        */}

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="city">
              City*
            </label>
            <input
              id="city"
              name="city"
              className={inputBase}
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.city}
            />
            {touched.city && errors.city && <p className={helpCls}>{errors.city}</p>}
          </div>

          <div>
            <label className={labelCls} htmlFor="state">
              State*
            </label>
            <div className="relative">
              <select
                id="state"
                name="state"
                className={`${inputBase} appearance-none`}
                value={form.state}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!errors.state}
              >
                <option value="">Select State</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <IoChevronDownOutline />
              </div>
              {touched.state && errors.state && <p className={helpCls}>{errors.state}</p>}
            </div>
          </div>
        </div>

        <div>
          <label className={labelCls} htmlFor="pin">
            Pin Code*
          </label>
          <input
            id="pin"
            name="pin"
            inputMode="numeric"
            pattern="\d*"
            maxLength={6}
            className={inputBase}
            placeholder="PIN Code"
            value={form.pin}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!errors.pin}
          />
          {touched.pin && errors.pin && <p className={helpCls}>{errors.pin}</p>}
        </div>
      </section>

      {needsConsent && (
        <div className="flex items-start gap-3 rounded-2xl bg-white border border-gold-100 shadow-card p-4">
          <Checkbox
            id="accept-terms"
            size="lg"
            checked={acceptedTerms}
            onCheckedChange={(v) => setAcceptedTerms(Boolean(v))}
          />
          <label htmlFor="accept-terms" className="text-sm font-nunito text-muted-foreground leading-relaxed cursor-pointer">
            I accept that I have read & understood the{" "}
            <a href="/privacy-policy" target="_blank" className="text-brand font-semibold underline underline-offset-2">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/terms-and-conditions" target="_blank" className="text-brand font-semibold underline underline-offset-2">
              Terms & Conditions
            </a>
            .
          </label>
        </div>
      )}

      <div>
        <Button
          type="submit"
          variant="brand-solid"
          disabled={!isValid || submitting || (needsConsent && !acceptedTerms)}
          aria-busy={submitting}
          className=" w-full disabled:opacity-60"
        >
          {submitting ? "Saving..." : isEdit ? "Save changes" : "Continue"}
        </Button>
        {isEdit ? (
          <button type="button" onClick={() => router.push('/profile')}
            className="mt-3 w-full py-2 text-sm font-semibold text-muted-foreground font-nunito">
            Cancel
          </button>
        ) : (
          <p className="mt-4 text-center text-xs text-muted-foreground font-nunito">
            Not your number?{" "}
            <button type="button" onClick={() => logout('/login')} className="font-semibold text-wine underline underline-offset-2">
              Log out
            </button>
          </p>
        )}
      </div>
    </form>
  )
}
