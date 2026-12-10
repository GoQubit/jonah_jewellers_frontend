"use client";
import { useState, useEffect } from "react";
import { AiFillGold } from "react-icons/ai";
import { Input } from "../ui/Input";
import { Button } from "../ui/buttons/Button";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import Modal from "../ui/Modal"; // ✅ Import your modal
import useIsAuth from "@/hooks/useIsAuth";
import useLogout from "@/hooks/useLogout";

export function InvestmentForm() {
  const materials = useSelector((state: RootState) => state.materials);
  const user = useSelector((state: RootState) => state.user);
  const isAuth = useIsAuth()
  const logout = useLogout()
  const router = useRouter();
  const pathname = usePathname()
  const redirectUrl = encodeURIComponent(pathname)

  const [investmentAmount, setInvestmentAmount] = useState<string>("");
  const [goldQuantity, setGoldQuantity] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [investmentAmountError, setInvestmentAmountError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");


  // materials.gold.price is the rate per 10 grams (as shown site-wide, e.g. "Today's Price: ₹135000/10gm")
  const GOLD_RATE_PER_10_GRAM = materials?.gold?.price || 100000;
  const GOLD_RATE_PER_GRAM = GOLD_RATE_PER_10_GRAM / 10;
  const quickAmounts = [10000, 20000, 25000, 50000];

  // Calculate gold quantity
  useEffect(() => {
    const amount = Number.parseFloat(investmentAmount) || 0;
    const quantity = amount / GOLD_RATE_PER_GRAM;
    setGoldQuantity(quantity);
  }, [investmentAmount]);

  // Validation
  useEffect(() => {
    if (investmentAmount && Number.parseFloat(investmentAmount) < 10000) {
      setInvestmentAmountError("Minimum investment amount is ₹10,000");
    } else setInvestmentAmountError("");
  }, [investmentAmount]);

  const handleQuickSelect = (amount: number) => {
    setInvestmentAmount(amount.toString());
  };

  const handleInvestSubmit = async () => {
    // ✅ Check if user is not logged in
    if (!user || !isAuth) {
      setModalMessage("Please log in first to invest in gold.");
      setModalOpen(true);
      return;
    }

    // ✅ Check if user role is BUYER
    if (user.role === "BUYER") {
      setModalMessage("You are a BUYER. Please create a Seller account to invest in gold.");
      setModalOpen(true);
      return;
    }

    // ✅ Proceed to payment
    setIsSubmitting(true);
    router.push(
      `/payment?planCategory=investment&investmentAmount=${investmentAmount}&gold=${goldQuantity.toFixed(3)}`
    );
    setIsSubmitting(false);
  };

  const isValidAmount = investmentAmount && Number.parseFloat(investmentAmount) >= 10000;

  return (
    <section id="investment-form" className="pt-5 pb-12 md:py-16 px-4 scroll-mt-28">
      <div className="max-w-2xl mx-auto">
        <div className="jj-card border border-gold-100 p-5 md:p-6">
          <div className="pb-6">
            <div className="flex items-center gap-2 text-lg font-semibold font-besley text-ink">
              <AiFillGold size={20} className="text-brand" /> Invest in Gold
            </div>
          </div>

          <div className="space-y-6">
            {/* Investment input */}
            <div>
              <label htmlFor="investment-amount" className="block text-sm font-semibold text-ink mb-2">
                Investment Amount*
              </label>
              <Input
                id="investment-amount"
                type="number"
                placeholder="Enter Amount"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(e.target.value)}
                className="w-full text-lg py-3"
                min="10000"
              />
              <p className="text-sm text-muted-foreground mt-1">*Minimum investment: ₹10,000 per month</p>
            </div>

            {/* Gold Quantity */}
            <div className="bg-gold-50 border border-gold-200 p-4 rounded-2xl">
              <p className="text-lg font-medium text-muted-foreground font-nunito">
                Gold Quantity: <span className="text-brand">{goldQuantity.toFixed(3)} Gram</span>
              </p>
            </div>

            {/* Quick amounts */}
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-3">Quick select popular amounts:</p>
              <div className="flex gap-3 flex-wrap">
                {quickAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleQuickSelect(amount)}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors font-nunito ${+investmentAmount === amount
                      ? "bg-ink text-white shadow-soft"
                      : "bg-white text-ink shadow-soft hover:bg-gold-50"
                      }`}
                  >
                    ₹{amount.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div>
              <Button
                variant="brand-solid"
                onClick={handleInvestSubmit}
                disabled={!isValidAmount || isSubmitting}
                className="w-full"
              >
                {isSubmitting ? "Processing..." : "Invest In Gold"}
              </Button>
              {investmentAmountError && <p className="text-red-600 text-xs">{investmentAmountError}</p>}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-gold-200 bg-gold-50 px-4 py-3">
          <p className="text-ink font-semibold text-sm">Buy at today&apos;s gold rate</p>
          <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">
            Your gold is booked at the current rate. Gold prices can go up or down; returns
            and lock-in follow the terms of your plan.
          </p>
        </div>
      </div>

      {/* ✅ Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <div className="text-center p-4">
          <p className="text-lg font-semibold text-ink">{modalMessage}</p>
          <div className="mt-4">
            {modalMessage.includes("log in") ? (
              <Button
                variant="brand-solid"
                className="w-full"
                onClick={() => {
                  router.push(`/login?redirect=${redirectUrl}`)
                }}
              >
                Go to Login
              </Button>
            ) : (
              <Button
                variant="brand-solid"
                className="w-full"
                onClick={() => {
                  logout(`/login?redirect=${redirectUrl}`)
                }}
              >
                Create Seller Account
              </Button>
            )}
          </div>
        </div>
      </Modal>
    </section>
  );
}
