import { Phone, Mail, MessageCircle, ChevronRight } from "lucide-react"
import Link from "next/link"

const CONTACTS = [
  {
    icon: Mail,
    title: "Email Support",
    note: "We reply within 24 hours",
    value: "support@jonahjewels.com",
    href: "mailto:support@jonahjewels.com",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    note: "Mon - Sat, 10 AM - 7 PM",
    value: "+91 766 886 4212",
    href: "https://wa.me/917668864212?text=Hi%20Jonah%20Jewels%2C%20I%20need%20help%20with",
    external: true,
  },
  {
    icon: Phone,
    title: "Call Us",
    note: "Mon - Sat, 10 AM - 7 PM",
    value: "+91 766 886 4212",
    href: "tel:+917668864212",
  },
]

const QUICK = [
  { label: "Track or cancel an order", href: "/orders" },
  { label: "Refund & cancellation policy", href: "/refund-policy" },
  { label: "Shipping policy", href: "/shipping-policy" },
  { label: "My kitty plans", href: "/kitty-dashboard" },
]

export default function HelpSupportPage() {
  return (
    <div className="min-h-screen bg-cream">
      <main className="wrapper mx-auto px-4 py-8 md:py-14 max-w-3xl">
        <div className="mb-6">
          <p className="jj-eyebrow">We&apos;re here to help</p>
          <h1 className="font-besley text-2xl md:text-3xl font-semibold text-ink mt-1">How can we help?</h1>
          <p className="text-sm text-muted-foreground mt-1">
            For an order, mention your order ID so we can help faster.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {CONTACTS.map(({ icon: Icon, title, note, value, href, external }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="rounded-2xl bg-white border border-gold-100 shadow-card p-4 flex md:flex-col items-center md:items-start gap-3 active:scale-[0.99] transition-transform"
            >
              <span className="w-11 h-11 shrink-0 rounded-full bg-gold-100 grid place-items-center text-brand">
                <Icon className="w-5 h-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-ink">{title}</span>
                <span className="block text-xs text-muted-foreground">{note}</span>
                <span className="block text-sm font-semibold text-brand mt-1 break-all">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-white border border-gold-100 shadow-card px-4">
          <h2 className="font-besley text-lg font-semibold text-ink pt-4">Quick help</h2>
          <div className="divide-y divide-gold-100">
            {QUICK.map((q) => (
              <Link key={q.href} href={q.href} className="flex items-center justify-between py-3.5 text-sm font-semibold text-ink">
                {q.label}
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
