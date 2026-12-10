import Image from "next/image";
import Link from "next/link";
import { BiPhone } from "react-icons/bi";
import { BsInstagram, BsMailbox, BsWhatsapp, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { IoMailOutline } from "react-icons/io5";

// Add your profile URLs here; empty ones are hidden.
const SOCIAL_LINKS = [
  { label: "Instagram", href: "", Icon: BsInstagram },
  { label: "Facebook", href: "", Icon: FaFacebook },
  { label: "YouTube", href: "", Icon: BsYoutube },
]

export default function Footer() {
  return (
    <div>
      <footer className="bg-gradient-wine text-white py-8 md:py-12 px-4 md:px-6 rounded-t-[32px] mt-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-8 mb-8">
            {/* Logo and Brand Description */}
            <div className="lg:col-span-1">
              {/* Logo */}
              <Link href={"/"} className='flex self-start items-start ' >
                <Image src={"/images/logo2.png"} alt="logo" width={100} height={80} />
              </Link>
              <p className="text-white/75 text-sm leading-relaxed">
                Jonah Jewels is a jewellery brand that deals in certified gold and diamond jewellery. Known for
                blending elegance with modern design, Jonah offers timeless pieces crafted with authenticity and
                precision.
              </p>
            </div>

            {/* Customer Service */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-4 md:mb-6 text-gold-300">Customer Service</h3>
              <ul className="space-y-1 md:space-y-3">
                <li>
                  <Link href="/orders" className="text-white/75 hover:text-white transition-colors text-sm">
                    Where's My Order?
                  </Link>
                </li>
                <li>
                  <Link href="/orders" className="text-white/75 hover:text-white transition-colors text-sm">
                    Track your order
                  </Link>
                </li>
                {/* <li>
                  <a href="#" className="text-white/75 hover:text-white transition-colors text-sm">
                    Fraud Warning Disclaimer
                  </a>
                </li> */}
                <li>
                  <Link href="/terms-and-conditions" className="text-white/75 hover:text-white transition-colors text-sm">
                    Terms of services
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="text-white/75 hover:text-white transition-colors text-sm">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Information */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-4 md:mb-6 text-gold-300">Information</h3>
              <ul className="space-y-1 md:space-y-3">
                <li>
                  <Link href="/kitty-plan" className="text-white/75 hover:text-white transition-colors text-sm">
                    Kitty Information
                  </Link>
                </li>
                <li>
                  <Link href="/invest-in-gold" className="text-white/75 hover:text-white transition-colors text-sm">
                    Investment Details
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-4 md:mb-6 text-gold-300">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <BiPhone className="w-5 h-5 text-white/75 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white/75 text-sm">Reach out to us Mon - Sat (10 AM - 7 PM)</p>
                    <a
                      href="tel:+917668864212"
                      className="text-lg font-medium text-brand hover:text-brandDark transition-colors"
                    >
                      +91 766 886 4212
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BsWhatsapp className="w-5 h-5 mt-1 flex-shrink-0 " />
                  <div>
                    <p className="text-white/75 text-sm">
                      Reach out to us Mon - Sat (10 AM - 7 PM)
                    </p>
                    <a
                      href="https://wa.me/917668864212?text=Hi%20there!%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-medium text-brand hover:text-brandDark transition-colors"
                    >
                      +91 766 886 4212
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IoMailOutline className="w-5 h-5 text-white/75 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white/75 text-sm">Email Us at</p>
                    <a
                      href="mailto:support@jonahjewels.com"
                      className="text-lg font-medium text-brand hover:text-brandDark transition-colors"
                    >
                      support@jonahjewels.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
            {/* Year updates automatically; suppressHydrationWarning covers a page cached across New Year */}
            <p className="text-white/60 text-sm mb-4 md:mb-0" suppressHydrationWarning>
              © {new Date().getFullYear()} Jonah Jewels. All Rights Reserved.
            </p>

            {/* Icons appear once a real link is added in SOCIAL_LINKS */}
            {SOCIAL_LINKS.some((s) => s.href) && (
              <div className="flex gap-4">
                {SOCIAL_LINKS.filter((s) => s.href).map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="text-white/60 hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}
