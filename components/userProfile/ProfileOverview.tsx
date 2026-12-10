"use client"
import { useState } from "react"
import Link from "next/link"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import { FiEdit2, FiPhone, FiMail, FiMapPin, FiUser, FiPackage, FiShoppingCart, FiHelpCircle, FiShield, FiFileText, FiChevronRight } from "react-icons/fi"
import { RiWallet3Line, RiLogoutBoxLine } from "react-icons/ri"
import { AiFillGold, AiFillGolden } from "react-icons/ai"
import { BsPatchCheckFill } from "react-icons/bs"
import ConfirmationModal from "../ui/ConfirmationModal"
import useLogout from "@/hooks/useLogout"
import { GENDER_LABELS } from "@/utils/profile"

type LinkItem = { href: string; title: string; sub: string; icon: React.ReactNode }

function Row({ icon, label, value, badge }: { icon: React.ReactNode; label: string; value?: string; badge?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-3.5">
      <span className="w-9 h-9 shrink-0 rounded-full bg-gold-50 border border-gold-100 grid place-items-center text-brand">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground font-nunito">{label}</p>
        <p className={`text-sm font-semibold font-nunito truncate ${value ? "text-ink" : "text-muted-foreground/70 font-normal italic"}`}>
          {value || "Not added"}
        </p>
      </div>
      {badge}
    </div>
  )
}

function LinkRow({ item }: { item: LinkItem }) {
  return (
    <Link href={item.href} className="flex items-center gap-3 py-3.5 group">
      <span className="w-9 h-9 shrink-0 rounded-full bg-gold-100 grid place-items-center text-brand">{item.icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink font-nunito">{item.title}</p>
        <p className="text-xs text-muted-foreground font-nunito truncate">{item.sub}</p>
      </div>
      <FiChevronRight className="text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}

export default function ProfileOverview() {
  const user = useSelector((state: RootState) => state.user)
  const logout = useLogout()
  const [confirmLogout, setConfirmLogout] = useState(false)

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ")
  const initials = ((user.firstName?.[0] || "") + (user.lastName?.[0] || "")).toUpperCase() || "J"
  const phone = user.mobileNumber ? `+91 ${user.mobileNumber}` : ""
  const addr = user.address
  const location = [addr?.city, addr?.state].filter(Boolean).join(", ") + (addr?.pinCode ? ` - ${addr.pinCode}` : "")
  const isSeller = user.role === "SELLER"

  const accountLinks: LinkItem[] = [
    ...(isSeller
      ? [{ href: "/seller-dashboard", title: "Seller Dashboard", sub: "Manage your gold investments", icon: <AiFillGolden className="w-4 h-4" /> }]
      : [
          { href: "/kitty-dashboard", title: "My Kitty Plans", sub: "Instalments, autopay & balance", icon: <RiWallet3Line className="w-4 h-4" /> },
          { href: "/gold-wallet", title: "My Gold Wallet", sub: "Gold purchases & withdrawals", icon: <AiFillGold className="w-4 h-4" /> },
        ]),
    { href: "/orders", title: "My Orders", sub: "Track orders & view history", icon: <FiPackage className="w-4 h-4" /> },
    { href: "/cart", title: "My Cart", sub: "Pieces waiting for you", icon: <FiShoppingCart className="w-4 h-4" /> },
  ]
  const helpLinks: LinkItem[] = [
    { href: "/help-and-support", title: "Help & Support", sub: "We're here Mon–Sat, 10 AM – 7 PM", icon: <FiHelpCircle className="w-4 h-4" /> },
    { href: "/privacy-policy", title: "Privacy Policy", sub: "How we keep your data safe", icon: <FiShield className="w-4 h-4" /> },
    { href: "/terms-and-conditions", title: "Terms & Conditions", sub: "The fine print", icon: <FiFileText className="w-4 h-4" /> },
  ]

  return (
    <div className="max-w-[640px] mx-auto px-4 pt-5 pb-10 flex flex-col gap-5">
      {/* Hero */}
      <section className="jj-fade-up rounded-3xl bg-gradient-wine text-white p-5 md:p-6 shadow-card relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-gold-300/10 blur-2xl pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-full bg-gradient-gold p-[2px] shadow-soft">
            <div className="w-full h-full rounded-full bg-wine grid place-items-center">
              <span className="font-besley text-2xl md:text-3xl font-semibold text-gold-200">{initials}</span>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-besley text-xl md:text-2xl font-semibold truncate">{fullName || "Jonah member"}</h1>
            <p className="text-sm text-white/75 font-nunito truncate">{phone}</p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-gold-200 font-nunito">
              {isSeller ? "Jonah Seller" : "Jonah Member"}
            </span>
          </div>
        </div>
        <Link
          href="/profile/edit"
          className="mt-5 flex items-center justify-center gap-2 w-full rounded-xl bg-white text-wine font-semibold text-sm py-2.5 font-nunito shadow-soft active:scale-[0.98] transition-transform"
        >
          <FiEdit2 className="w-4 h-4" /> Edit profile
        </Link>
      </section>

      {/* Details */}
      <section className="jj-fade-up rounded-2xl bg-white border border-gold-100 shadow-card px-4" style={{ animationDelay: "60ms" }}>
        <div className="flex items-center justify-between pt-4">
          <h2 className="font-besley text-lg font-semibold text-ink">Personal details</h2>
          <Link href="/profile/edit" className="text-xs font-semibold text-brand font-nunito flex items-center gap-1">
            <FiEdit2 className="w-3.5 h-3.5" /> Edit
          </Link>
        </div>
        <div className="divide-y divide-gold-100">
          <Row icon={<FiUser className="w-4 h-4" />} label="Full name" value={fullName} />
          <Row
            icon={<FiPhone className="w-4 h-4" />}
            label="Mobile"
            value={phone}
            badge={phone ? <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 font-nunito"><BsPatchCheckFill /> Verified</span> : null}
          />
          <Row icon={<FiMail className="w-4 h-4" />} label="Email" value={user.email} />
          <Row icon={<FiUser className="w-4 h-4" />} label="Gender" value={user.gender ? GENDER_LABELS[user.gender] || user.gender : ""} />
          <Row icon={<FiMapPin className="w-4 h-4" />} label="Location" value={location.trim()} />
        </div>
        {!user.email && (
          <Link href="/profile/edit" className="mb-4 flex items-center gap-2 rounded-xl bg-gold-50 border border-gold-100 px-3 py-2.5 text-xs text-ink font-nunito">
            <FiMail className="text-brand shrink-0" />
            <span className="flex-1">Add your email to get invoices and order updates.</span>
            <FiChevronRight className="text-brand" />
          </Link>
        )}
      </section>

      {/* Account */}
      <section className="jj-fade-up rounded-2xl bg-white border border-gold-100 shadow-card px-4" style={{ animationDelay: "120ms" }}>
        <h2 className="font-besley text-lg font-semibold text-ink pt-4">My account</h2>
        <div className="divide-y divide-gold-100">
          {accountLinks.map((l) => <LinkRow key={l.href} item={l} />)}
        </div>
      </section>

      {/* Help */}
      <section className="jj-fade-up rounded-2xl bg-white border border-gold-100 shadow-card px-4" style={{ animationDelay: "180ms" }}>
        <h2 className="font-besley text-lg font-semibold text-ink pt-4">Help & legal</h2>
        <div className="divide-y divide-gold-100">
          {helpLinks.map((l) => <LinkRow key={l.href} item={l} />)}
        </div>
      </section>

      <button
        onClick={() => setConfirmLogout(true)}
        className="flex items-center justify-center gap-2 w-full rounded-2xl border border-red-200 bg-white py-3 text-sm font-semibold text-red-600 font-nunito active:scale-[0.98] transition-transform"
      >
        <RiLogoutBoxLine className="w-4 h-4" /> Log out
      </button>

      <ConfirmationModal
        isOpen={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={() => { setConfirmLogout(false); logout("/") }}
        title="Log out?"
        description="You'll need your phone number and an OTP to log in again."
        confirmText="Log out"
        cancelText="Stay"
      />
    </div>
  )
}
