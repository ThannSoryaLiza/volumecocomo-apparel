'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { SectionHeading } from '@/components/page-hero'

const products = [
  {
    id: 'cotton-poplin-blouse',
    name: 'Black and White Vertical Striped Maxi Dress',
    category: 'Everyday essentials',
    description:
      'A sleeveless V-neck maxi dress with a solid black bodice/waistband trim and bold vertical black-and-white stripes on the skirt.',
    material: 'Cotton poplin',
    image: '/images/product3.webp',
    price: 8,
  },
  {
    id: 'garden-midi-dress',
    name: 'Mint Green Mandala Print Boho Crochet-Trim Tunic Top',
    category: 'Made for movement',
    description:
      'A loose-fitting, short-sleeve bohemian blouse in a muted mint/sage green medallion (mandala) print, accented with a cream crochet-lace V-neckline and tie-front tassels.',
    material: 'Printed rayon',
    image: '/images/product2.webp',
    price: 18,
  },
  {
    id: 'relaxed-linen-shirt',
    name: 'Black and White Striped Poncho / Kaftan Blouse',
    category: 'A considered classic',
    description:
      'A draped, sheer chiffon poncho-style top featuring horizontal black-and-white stripes, a solid black vertical center panel, a V-neckline with a gold bar detail, and a sharkbite/handkerchief hem.',
    material: 'Linen blend',
    image: '/images/shop3.jpg',
    price: 6,
  },
  {
    id: 'soft-pleat-midi-skirt',
    name: 'Red Tribal / Aztec Print Crochet-Trim Kaftan Top',
    category: 'The finishing touch',
    description:
      'A red, navy, and tan geometric/tribal-patterned boho tunic blouse with flutter sleeves and an intricate white crochet-lace V-neckline.',
    material: 'Poly crepe',
    image: '/images/shop4.jpg',
    price: 12,
  },
  {
    id: 'viscose-wrap-top',
    name: 'Red, Taupe, and Brown Tie-Dye Sleeveless Belted Maxi Dress',
    category: 'Easy elegance',
    description:
      'A sleeveless scoop-neck chiffon dress with an abstract watercolor/tie-dye pattern in red, gray/taupe, and dark brown, cinched at the waist with a thin belt and featuring a draped skirt.',
    material: 'Viscose challis',
    image: '/images/shop5.jpg',
    price: 15,
  },
  {
    id: 'tiered-maxi-dress',
    name: 'Red-to-White Ombre Chiffon Tunic Blouse',
    category: 'The weekend escape',
    description:
      'A sheer, lightweight chiffon blouse featuring a gradient red-to-white ombre effect, a split V-neck/mandarin collar with a 3-button henley placket, and 3/4 roll-tab sleeves.',
    material: 'Cotton voile',
    image: '/images/shop6.jpg',
    price: 10,
  },
] as const

type CartItem = {
  productId: (typeof products)[number]['id']
  quantity: number
}

const storageKey = 'vulomecocomo-shop-cart'
const maxQuantity = 99
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false
  const item = value as { productId?: unknown; quantity?: unknown }
  return (
    typeof item.productId === 'string' &&
    products.some((product) => product.id === item.productId) &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    item.quantity <= maxQuantity
  )
}

function readCart(): CartItem[] {
  const saved = window.localStorage.getItem(storageKey)
  if (!saved) return []

  const parsed: unknown = JSON.parse(saved)
  if (!Array.isArray(parsed)) return []

  const merged = new Map<CartItem['productId'], number>()
  for (const value of parsed) {
    if (!isCartItem(value)) continue
    const quantity = Math.min(maxQuantity, (merged.get(value.productId) ?? 0) + value.quantity)
    merged.set(value.productId, quantity)
  }
  return Array.from(merged, ([productId, quantity]) => ({ productId, quantity }))
}

export function Shop() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartReady, setCartReady] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    try {
      setCart(readCart())
    } catch (error) {
      console.error('Unable to load the saved shop cart.', error)
      setNotice('Your saved cart could not be loaded. You can still add items to a new cart.')
    } finally {
      setCartReady(true)
    }
  }, [])

  useEffect(() => {
    if (!cartReady) return
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(cart))
    } catch (error) {
      console.error('Unable to save the shop cart.', error)
      setNotice('Your cart changed, but could not be saved in this browser.')
    }
  }, [cart, cartReady])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(''), 3500)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = useMemo(
    () =>
      cart.reduce((total, item) => {
        const product = products.find((entry) => entry.id === item.productId)
        return total + (product ? product.price * item.quantity : 0)
      }, 0),
    [cart],
  )

  function addToCart(productId: CartItem['productId']) {
    const currentQuantity = cart.find((item) => item.productId === productId)?.quantity ?? 0
    if (currentQuantity >= maxQuantity) {
      setNotice('The maximum quantity for this item is already in your cart.')
      return
    }

    setCart((current) => {
      const existing = current.find((item) => item.productId === productId)
      if (existing) {
        return current.map((item) =>
          item.productId === productId ? { ...item, quantity: Math.min(maxQuantity, item.quantity + 1) } : item,
        )
      }
      return [...current, { productId, quantity: 1 }]
    })
    const product = products.find((entry) => entry.id === productId)
    setNotice(`${product?.name ?? 'Item'} added to your cart.`)
  }

  function changeQuantity(productId: CartItem['productId'], adjustment: number) {
    setCart((current) =>
      current.flatMap((item) => {
        if (item.productId !== productId) return [item]
        const quantity = item.quantity + adjustment
        return quantity > 0 ? [{ ...item, quantity: Math.min(maxQuantity, quantity) }] : []
      }),
    )
  }

  function removeFromCart(productId: CartItem['productId']) {
    setCart((current) => current.filter((item) => item.productId !== productId))
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <Image
          src="/images/showroom2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-primary/60" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:py-20 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-5">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">The VulomeCocomo edit</p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl">
              Considered pieces, made to be worn.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/85 text-pretty">
              Explore the silhouettes, fabrics and finishing behind our women’s apparel collections.
            </p>
          </div>
        </div>
        <div className="stitch-border" aria-hidden="true" />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col gap-4 border-b pb-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Shop the edit"
            title="Made with care. Ready for your rotation."
            description="Discover wardrobe staples inspired by the fabrics, fits and finishing our teams know best."
          />
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground sm:text-right">
            Sample collection and indicative USD prices for demonstration. Availability and final pricing are confirmed by our sales team.
          </p>
        </div>

        {notice && (
          <p role="status" aria-live="polite" className="mb-6 rounded-md border border-accent/50 bg-accent/10 px-4 py-3 text-sm font-medium">
            {notice}
          </p>
        )}

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:gap-12">
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <article key={product.id} className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-shadow duration-300 hover:shadow-lg">
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src={product.image}
                    alt={`${product.name} apparel sample`}
                    fill
                    priority={index < 2}
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">{product.category}</p>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h2 className="font-display text-lg font-bold leading-snug">{product.name}</h2>
                    <p className="shrink-0 font-semibold">{currency.format(product.price)}</p>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                  <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Fabric:</span> {product.material}
                  </p>
                  <button
                    type="button"
                    onClick={() => addToCart(product.id)}
                    disabled={cart.find((item) => item.productId === product.id)?.quantity === maxQuantity}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside id="shopping-cart" aria-labelledby="cart-title" className="scroll-mt-24 rounded-lg border bg-card p-5 sm:p-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 id="cart-title" className="font-display text-xl font-bold">Your bag</h2>
              <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">{cartCount} items</span>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <ShoppingBag className="size-8 text-muted-foreground" aria-hidden="true" />
                <p className="font-medium">Your bag is waiting.</p>
                <p className="text-sm text-muted-foreground">Add a piece from the collection to get started.</p>
              </div>
            ) : (
              <ul className="divide-y">
                {cart.map((item) => {
                  const product = products.find((entry) => entry.id === item.productId)
                  if (!product) return null
                  return (
                    <li key={item.productId} className="flex gap-4 py-4">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
                        <Image src={product.image} alt="" fill sizes="64px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold leading-snug">{product.name}</h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId)}
                            className="rounded p-1 text-muted-foreground transition-colors hover:text-destructive"
                            aria-label={`Remove ${product.name} from bag`}
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{currency.format(product.price * item.quantity)}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => changeQuantity(item.productId, -1)}
                            className="inline-flex size-7 items-center justify-center rounded border transition-colors hover:bg-secondary"
                            aria-label={`Decrease ${product.name} quantity`}
                          >
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-6 text-center text-sm tabular-nums" aria-label={`Quantity ${item.quantity}`}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => changeQuantity(item.productId, 1)}
                            disabled={item.quantity >= maxQuantity}
                            className="inline-flex size-7 items-center justify-center rounded border transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}

            <dl className="flex flex-col gap-3 border-t pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium tabular-nums">{currency.format(subtotal)}</dd>
              </div>
              <div className="flex justify-between border-t pt-3 text-base font-bold">
                <dt>Total</dt>
                <dd className="tabular-nums">{currency.format(subtotal)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Sample totals only. Shipping, taxes and final prices are confirmed when you contact our sales team.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}