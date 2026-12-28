import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Category } from '@/lib/site-data'

export function CategoryCard({
  category,
  image,
  productStyle,
  productId,
  registerNo,
  printId,
}: {
  category: Category
  image?: string
  productStyle?: string
  productId?: string
  registerNo?: string
  printId?: string
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Link href={`/products#product-${category.slug}`} className="flex flex-1 flex-col">
      {image && <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={image}
          alt={`${category.name} sample from VolumeCocomo Apparel`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-sm bg-background/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground">
          Missy · Petite · Plus
        </span>
      </div>}
      <div className={`flex flex-1 flex-col gap-2 p-5 ${!image ? 'min-h-40 justify-center' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold tracking-tight">{category.name}</h3>
          <ArrowUpRight
            className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{category.tagline}</p>
        {productStyle && productId && (
            <div className="mt-2 border-t pt-3 text-xs leading-relaxed text-muted-foreground">
              <p><span className="font-semibold text-foreground">Style:</span> <span className="font-mono">{productStyle}</span></p>
              <p><span className="font-semibold text-foreground">Product ID:</span> <span className="font-mono">{productId}</span></p>
              {registerNo && <p><span className="font-semibold text-foreground">Register no.:</span> <span className="font-mono">{registerNo}</span></p>}
              {printId && <p><span className="font-semibold text-foreground">Print no.:</span> <span className="font-mono">{printId}</span></p>}
              </div>
        )}
      </div>
      </Link>
    </article>
  )
}
