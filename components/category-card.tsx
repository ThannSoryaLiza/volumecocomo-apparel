import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Category } from '@/lib/site-data'

export function CategoryCard({ category, image = category.image }: { category: Category; image?: string }) {
  return (
    <Link
      href={`/products`}
      className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={image}
          alt={`${category.name} sample from VolumenCocomo Apparel`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-sm bg-background/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground">
          Missy · Petit · Plus
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold tracking-tight">{category.name}</h3>
          <ArrowUpRight
            className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{category.tagline}</p>
      </div>
    </Link>
  )
}
