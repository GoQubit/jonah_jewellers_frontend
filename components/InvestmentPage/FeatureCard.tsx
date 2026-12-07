
interface FeatureCardProps {
  icon: any
  title: string
  subtitle: string
  description: string
  bgColor: string
  iconColor: string
}

export function FeatureCard({ icon: Icon, title, subtitle, description, bgColor, iconColor }: FeatureCardProps) {
  return (
    <div className="group transition-all duration-500 border border-gold-100 bg-white rounded-3xl shadow-card hover:-translate-y-1 hover:border-gold-200 ">
      <div className="p-8 text-center">
        <div
          className={`w-16 h-16 ${bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}
        >
          <Icon className={`w-8 h-8 ${iconColor}`} />
        </div>

        <h3 className=" font-besley text-xl md:text-2xl font-semibold text-ink ">{title}</h3>

        <p className="text-brand text-base font-semibold mb-3">{subtitle}</p>

        <p className="text-muted-foreground text-base leading-relaxed font-nunito ">{description}</p>
      </div>
    </div>
  )
}
