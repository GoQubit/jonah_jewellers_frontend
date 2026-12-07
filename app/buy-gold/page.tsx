import { BuyGoldHeroSection } from "@/components/BuyGoldPage/HeroSection";
import { BuyGoldForm } from "@/components/buyGoldDashboard/components/BuyGoldForm";
import { WhyBuyGoldSection } from "@/components/BuyGoldPage/WhyBuyGoldSection";

export default function BuyGoldPage() {
  return (
    <main className="min-h-screen bg-cream">
      <BuyGoldHeroSection />
      <section id="buy-gold-form" className="py-12 md:py-16 px-4 scroll-mt-28">
        <div className="max-w-2xl mx-auto">
          <BuyGoldForm />
        </div>
      </section>
      <WhyBuyGoldSection />
    </main>
  );
}
