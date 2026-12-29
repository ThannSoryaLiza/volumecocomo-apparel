'use client'

import Image from 'next/image'
import { ShieldCheck } from 'lucide-react'

export type CertificationCardProps = {
  image: string
  alt: string
  badge?: string
  title?: string
  subtitle?: string
  summary?: string
}

export function CertificationCard({
  image,
  alt,
  badge,
  title,
  subtitle,
  summary,
}: CertificationCardProps) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div
        className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary/60 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="flex flex-1 flex-col gap-4 p-6">
        {badge && (
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/8 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-wider text-primary transition-colors duration-300 group-hover:bg-accent/20">
              <ShieldCheck className="size-3.5 text-accent" aria-hidden="true" />
              {badge}
            </span>
          </div>
        )}

        <div className="relative flex h-36 w-full items-center justify-center rounded-xl border border-border/70 bg-white p-4 transition-colors duration-300 group-hover:border-primary/20">
          <div className="relative h-full w-full">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 30vw, 100vw"
              className="object-contain transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>

        {(title || subtitle || summary) && (
          <div className="flex flex-1 flex-col gap-1.5 pt-1">
            {title && (
              <h3 className="font-display text-lg font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs font-semibold uppercase tracking-wider text-primary/75">
                {subtitle}
              </p>
            )}
            {summary && (
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {summary}
              </p>
            )}
          </div>
        )}
      </div>
    </li>
  )
}
