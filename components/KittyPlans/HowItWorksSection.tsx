import { FaHome, FaCalendarCheck, FaGem } from "react-icons/fa"

export default function HowItWorksSection() {
  const steps = [
    {
      icon: <FaHome className="text-xl md:text-2xl text-gold-300" />,
      title: "You Pay for 11 Months:",
      description: "Contribute a fixed amount of your choice every month.",
      width: 'max-w-[450px]'
    },
    {
      icon: <FaCalendarCheck className="text-xl md:text-2xl text-gold-300" />,
      title: "We Pay the 12th Month:",
      description: "As a token of appreciation, we contribute the 12th installment for you.",
      width: 'max-w-[550px]'
    },
    {
      icon: <FaGem className="text-xl md:text-2xl text-gold-300" />,
      title: "Get the Full Value to Purchase Jewellery:",
      description:
        "After 12 months, redeem the total amount (your 11 months + our 1 month) towards purchasing your favorite gold, diamond, or silver jewellery.",
      width: 'max-w-[650px]'
    },
  ]

  return (
    <section
      className="px-4 md:px-6 py-12 md:py-16"
    >
      <div className="wrapper">
        <div className="text-center mb-10 md:mb-12">
          <p className="jj-eyebrow text-brand">3 simple steps</p>
          <h2 className="mt-2 font-besley font-semibold text-2xl md:text-4xl text-ink">How It Works</h2>
          <p className="mt-2 text-sm md:text-base text-muted-foreground font-nunito">Three simple steps to start your Kitty Investment Journey</p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="w-1.5 h-1.5 rotate-45 bg-gold-400" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400" />
          </div>
        </div>

        <div className="relative space-y-5 md:space-y-6 flex flex-col items-center">
          {steps.map((step, index) => (
            <div key={index} className={`relative w-full flex items-start gap-4 md:gap-6 bg-white rounded-3xl border border-gold-100 p-5 md:p-6 shadow-card transition-all duration-500 hover:-translate-y-0.5 hover:border-gold-200 ${step.width} `}>
              <div className="relative bg-gradient-wine w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-[0_10px_24px_-12px_rgba(58,11,22,0.7)]">
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-gold text-wine text-xs font-bold grid place-items-center">{index + 1}</span>
                {step.icon}
              </div>
              <div className="flex-1 text-base md:text-lg">
                <h3 className="font-semibold font-besley text-ink mb-1.5">{step.title}</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
