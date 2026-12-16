'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

type StockItem = {
  style: string
  color: string
  availableQty: number
  weightKg: number
  image: string | null
}

export function WinfashionStock() {
  const [items, setItems] = useState<StockItem[]>([])

  useEffect(() => {
    fetch('/data/winfashion-stock.json')
      .then((response) => (response.ok ? response.json() : []))
      .then((data: StockItem[]) => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]))
  }, [])

  if (items.length === 0) return null

  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
      <div className="mb-6 border-b pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Live availability</p>
        <h2 className="mt-2 font-display text-2xl font-bold">Ready stock</h2>
        <p className="mt-2 text-sm text-muted-foreground">Current quantities from our production inventory. Contact sales to confirm availability.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item, index) => (
          <article key={`${item.style}-${item.color}-${index}`} className="overflow-hidden rounded-lg border bg-card">
            <div className="relative aspect-[4/3] bg-muted">
              {item.image ? (
                <Image src={item.image} alt={`${item.style} in ${item.color}`} fill sizes="(min-width: 1280px) 25vw, 50vw" className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Photo unavailable</div>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 p-4 text-sm">
              <div><dt className="text-xs text-muted-foreground">Style</dt><dd className="mt-1 font-semibold">{item.style || '—'}</dd></div>
              <div><dt className="text-xs text-muted-foreground">Color</dt><dd className="mt-1 font-semibold">{item.color || '—'}</dd></div>
              <div><dt className="text-xs text-muted-foreground">Available qty</dt><dd className="mt-1 font-semibold">{item.availableQty.toLocaleString()}</dd></div>
              <div><dt className="text-xs text-muted-foreground">Weight</dt><dd className="mt-1 font-semibold">{item.weightKg.toLocaleString()} kg</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}
