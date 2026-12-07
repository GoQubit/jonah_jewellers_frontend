// Shared section heading: serif title, soft subtitle and a small gold divider.
export function PageHeader({ title, subtitle, eyebrow }: { title: string; subtitle: string; eyebrow?: string }) {
  return (
    <div className="text-center">
      {eyebrow && <p className="jj-eyebrow text-brand mb-2">{eyebrow}</p>}
      <h1 className="text-2xl md:text-4xl font-semibold text-ink mb-2 font-besley">{title}</h1>
      <p className="text-muted-foreground text-sm md:text-base font-nunito">{subtitle}</p>
      <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400" />
        <span className="w-1.5 h-1.5 rotate-45 bg-gold-400" />
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400" />
      </div>
    </div>
  )
}
