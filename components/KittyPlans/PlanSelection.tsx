"use client";
import Link from "next/link";
import { useState } from "react";
import { BiSolidOffer } from "react-icons/bi";
import { FaCrown } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline, IoMdTime } from "react-icons/io";
import { GrEmptyCircle } from "react-icons/gr";
import { useSelector } from "react-redux";
import { useCookies } from "react-cookie";
import { usePathname, useRouter } from "next/navigation";

import Modal from "../ui/Modal"; // ✅ import your generic modal
import { RootState } from "@/redux/store";
import { Button } from "../ui/buttons/Button";
import useLogout from "@/hooks/useLogout";

export default function PlanSelection() {
  const [cookie] = useCookies(["authToken"]);
  const router = useRouter();
  const isAuth = cookie.authToken;
  const logout = useLogout()
  const user = useSelector((state: RootState) => state.user);
  const pathname = usePathname()
  const redirectUrl = encodeURIComponent(pathname)


  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const plans = [
    {
      id: "premium",
      name: "12-Month Premium Plan",
      subtitle: "Best value with maximum benefits",
      duration: "11 months",
      icon: <FaCrown className="text-4xl text-brand" />,
      discountText: "12th month installment on us – Jonah Jewels.",
      features: [
        "Pay for only 11 months and get 12th month installment completely FREE",
        "Maximum savings",
      ],
      buttonText: "Start Kitty",
      link: "/start-kitty?plan=12-month",
      popular: true,
    },
    {
      id: "quick",
      name: "3 Month Quick Plan",
      subtitle: "Best value for short-term savings",
      duration: "3 months",
      icon: <GrEmptyCircle className="text-4xl text-brand" />,
      discountText: "You Get 20% OFF on Making Charges",
      features: [
        "Pay for 3 months and get 20% off on making charges",
        "Quick Completion",
      ],
      buttonText: "Start Kitty",
      link: "/start-kitty?plan=3-month",
      popular: false,
    },
    {
      id: "balanced",
      name: "6 Month Balanced Plan",
      subtitle: "Best value for medium-term savings",
      duration: "6 months",
      icon: <IoMdTime className="text-4xl text-brand" />,
      discountText: "You Get 30% OFF on Making Charges",
      features: [
        "Pay for 6 months and get 30% off on making charges",
        "Balanced investment",
      ],
      buttonText: "Start Kitty",
      link: "/start-kitty?plan=6-month",
      popular: false,
    },
  ];

  const handleStartKitty = (link: string) => {
    if (!isAuth) {
      setPopupMessage("Please login first to start a kitty plan.");
      setShowPopup(true);
      return;
    }

    if (user?.role !== "BUYER") {
      setPopupMessage(
        "You are logged in as a SELLER. Please create a BUYER account to start a kitty."
      );
      setShowPopup(true);
      return;
    }

    // ✅ Redirect to plan if all conditions are met
    router.push(link);
  };

  return (
    <section id="kitty-plans" className="px-4 md:px-6 pt-8 pb-12 md:py-16 scroll-mt-28">
      <div className="wrapper">
        <div className="text-center mb-10 md:mb-12">
          <p className="jj-eyebrow text-brand">Kitty plans</p>
          <h2 className="mt-2 font-besley font-semibold text-2xl md:text-4xl text-ink">Choose Your Plan</h2>
          <p className="mt-2 text-sm md:text-base text-muted-foreground font-nunito">Select the plan duration and monthly investment amount</p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="w-1.5 h-1.5 rotate-45 bg-gold-400" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col bg-white border rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 ${plan.popular ? "border-gold-300 shadow-[0_22px_45px_-22px_rgba(168,116,31,0.6)] md:scale-[1.03]" : "border-gold-100 shadow-card hover:border-gold-200"
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-gold text-wine px-4 py-1 rounded-full text-sm font-semibold shadow-soft whitespace-nowrap">
                    ⭐ Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6 font-nunito">
                <div className="mb-4 text-center flex justify-center items-center ">
                  {plan.icon}
                </div>
                <h3 className="text-xl font-besley font-semibold text-ink">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.subtitle}
                </p>
                <div className="text-base flex items-center justify-between gap-2 bg-gold-50 border border-gold-100 px-3 py-2 rounded-xl text-muted-foreground">
                  You Pay:
                  <span
                    className={`font-semibold ${plan.popular ? "text-brand" : "text-brand"
                      }`}
                  >
                    {plan.duration}
                  </span>
                </div>
              </div>

              <div
                className={`text-center p-3 rounded-lg mb-4 ${plan.popular ? "bg-gold-50" : "bg-gold-50"
                  }`}
              >
                <p
                  className={`flex gap-2 items-center text-start ${plan.popular ? "text-brand" : "text-brand"
                    }`}
                >
                  {plan.popular ? <FaCrown size={18} /> : <BiSolidOffer size={18} />}
                  {plan.discountText}
                </p>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <IoMdCheckmarkCircleOutline className="text-brand mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleStartKitty(plan.link)}
                className={`w-full py-3 px-4 rounded-full font-semibold font-nunito transition-all duration-300 active:scale-[0.98] ${plan.popular
                  ? "bg-gradient-wine text-white shadow-[0_10px_24px_-12px_rgba(58,11,22,0.7)]"
                  : "border-brand border-[1.5px] hover:bg-gradient-button hover:text-white hover:border-transparent text-brand"
                  }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Generic Modal Popup */}
      <Modal
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
      >
        <div className="text-center space-y-4">
          <p className="text-lg font-semibold text-ink">{popupMessage}</p>
          <div className="mt-4">
            {popupMessage.includes("kitty plan") ? (
              <Button
                variant="brand-solid"
                className="w-full"
                onClick={() => router.push(`/login?redirect=${redirectUrl}`)}
              >
                Go to Login
              </Button>
            ) : (
              <Button
                variant="brand-solid"
                className="w-full"
                onClick={() => logout(`/login?redirect=${redirectUrl}`)}
              >
                Create Buyer Account
              </Button>
            )}
          </div>
          {/* <button
            onClick={() => setShowPopup(false)}
            className="mt-2 bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand/90"
          >
            OK
          </button> */}
        </div>
      </Modal>
    </section>
  );
}
