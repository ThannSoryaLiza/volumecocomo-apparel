import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/images/logo.jpg"
        alt=""
        aria-hidden="true"
        width={40}
        height={40}
        className="size-10 rounded-md object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className={cn('font-display text-lg font-bold tracking-tight', inverted ? 'text-primary-foreground' : 'text-foreground')}>
          VolumeCocomo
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
