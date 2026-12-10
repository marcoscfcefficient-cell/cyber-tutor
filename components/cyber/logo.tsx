import { cn } from '@/lib/utils'

export function Logo({ className, subtitle = true, tone = 'default' }: { className?: string; subtitle?: boolean; tone?: 'default' | 'light' }) {
  return (
    <div className={cn('flex flex-col leading-tight', className)}>
      <span
        className={cn(
          'font-display font-bold tracking-wide',
          tone === 'light' ? 'text-xl uppercase text-navy-foreground' : 'text-2xl text-foreground',
        )}
      >
        <span aria-hidden="true">📱 </span>Cyber Tutor<span aria-hidden="true"> 🎓</span>
      </span>
      {subtitle && (
        <span className={cn('text-xs font-medium', tone === 'light' ? 'text-sidebar-foreground' : 'text-muted-foreground')}>
          Centro de aprendizagem
        </span>
      )}
    </div>
  )
}
