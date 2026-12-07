import { FaCalendarAlt, FaGift, FaShieldAlt } from "react-icons/fa"

export default function BenefitsSection() {
  const benefits = [
    {
      icon: <FaCalendarAlt className="text-2xl text-wine " />,
      title: "Start Planning",
      description: "Plan ahead for your future luxury purchases with flexible monthly investments",
    },
    {
      icon: <FaGift className="text-2xl text-wine " />,
      title: "Special Rewards",
      description: "Get exclusive discounts and rewards for special occasions and celebrations",
    },
    {
      icon: <FaShieldAlt className="text-2xl text-wine " />,
      title: "Premium Benefits",
      description: "Pay 11 installments and enjoy 100% savings on your 12th month purchase",
    },
  ]

  return (
    <section className="px-4 md:px-6 py-12 md:py-16">
      <div className="wrapper">
        <div className="text-center mb-10 md:mb-12">
          <p className="jj-eyebrow text-brand">Benefits</p>
          <h2 className="mt-2 font-besley font-semibold text-2xl md:text-4xl text-ink">Why Choose Our Kitty Plan?</h2>
          <p className="mt-2 text-sm md:text-base text-muted-foreground font-nunito">Get more for the perfect blend of smart planning and investment rewards</p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="w-1.5 h-1.5 rotate-45 bg-gold-400" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 justify-items-center">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center w-full max-w-[360px] rounded-3xl bg-white border border-gold-100 shadow-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-200">
              <div className="bg-gradient-gold w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_10px_24px_-10px_rgba(201,151,58,0.9)] text-wine ">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-besley font-semibold text-ink mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
