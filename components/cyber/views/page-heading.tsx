export function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-petrol dark:text-sidebar-highlight">{eyebrow}</p>
      <h1 className="font-display text-5xl font-bold leading-none tracking-tight text-balance">{title}</h1>
      <p className="leading-relaxed text-muted-foreground text-pretty">{description}</p>
    </div>
  )
}
