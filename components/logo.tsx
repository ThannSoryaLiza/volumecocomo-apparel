import { cn } from '@/lib/utils'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={cn(
          'flex size-9 items-center justify-center rounded-md font-display text-sm font-extrabold tracking-tight',
          inverted ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground',
        )}
      >
        VC
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('font-display text-lg font-bold tracking-tight', inverted ? 'text-primary-foreground' : 'text-foreground')}>
          VulomeCocomo
        </span>
        <span
          className={cn(
            'mt-1 text-[11px] font-medium uppercase tracking-[0.2em]',
            inverted ? 'text-primary-foreground/70' : 'text-muted-foreground',
          )}
        >
          Apparel Inc.
        </span>
      </span>
    </span>
  )
}
