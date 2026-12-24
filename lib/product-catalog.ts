export type ProductCategoryName = 'Shirt' | 'Tops' | 'Dress' | 'Skirts'

export type ProductCategorySlug = 'shirts' | 'tops' | 'dresses' | 'skirts'

export type ProductView = {
  label: 'Front' | 'Back' | 'Side 1' | 'Side 2'
  src: string
}

export type ProductItem = {
  id: string
  /** Leave empty until official garment names are provided (do not invent names). */
  name?: string
  /** Print IDs associated with this garment (must match PrintDesign.printId). */
  printIds?: string[]
  category: ProductCategoryName
  categorySlug: ProductCategorySlug
  frontImage: string
  views: ProductView[]
}

export type ProductCatalogCategory = {
  title: ProductCategoryName
  slug: ProductCategorySlug
  singular: string
  products: ProductItem[]
}

function buildProduct(
  id: string,
  category: ProductCategoryName,
  categorySlug: ProductCategorySlug,
  options?: {
    /** File prefix when the filename differs from the trimmed garment ID (e.g. "104613 "). */
    filePrefix?: string
    /** Set true for garments whose -1 and -2 photos are Back and Front respectively. */
    swapFrontBack?: boolean
    name?: string
    /** Associated Print IDs (one or more). */
    printIds?: string[]
  },
): ProductItem {
  const prefix = encodeURIComponent(options?.filePrefix ?? id)
  const frontFile = options?.swapFrontBack ? `${prefix}-2.webp` : `${prefix}-1.webp`
  const backFile = options?.swapFrontBack ? `${prefix}-1.webp` : `${prefix}-2.webp`

  const views: ProductView[] = [
    { label: 'Front', src: `/products/${frontFile}` },
    { label: 'Back', src: `/products/${backFile}` },
    { label: 'Side 1', src: `/products/${prefix}-3.webp` },
    { label: 'Side 2', src: `/products/${prefix}-4.webp` },
  ]

  return {
    id,
    name: options?.name,
    printIds: options?.printIds,
    category,
    categorySlug,
    frontImage: views[0].src,
    views,
  }
}

export const products: ProductItem[] = [
  // Shirt (6)
  buildProduct('104773', 'Shirt', 'shirts'),
  buildProduct('104779', 'Shirt', 'shirts'),
  buildProduct('104780', 'Shirt', 'shirts'),
  buildProduct('104782', 'Shirt', 'shirts'),
  buildProduct('104791', 'Shirt', 'shirts'),
  buildProduct('104793', 'Shirt', 'shirts'),

  // Tops (28)
  buildProduct('104594', 'Tops', 'tops'),
  buildProduct('104596', 'Tops', 'tops'),
  buildProduct('104600', 'Tops', 'tops'),
  buildProduct('104610', 'Tops', 'tops'),
  buildProduct('104612', 'Tops', 'tops'),
  buildProduct('104613', 'Tops', 'tops', { filePrefix: '104613 ' }),
  buildProduct('104614', 'Tops', 'tops'),
  buildProduct('104615', 'Tops', 'tops'),
  buildProduct('104645', 'Tops', 'tops'),
  buildProduct('104646', 'Tops', 'tops'),
  buildProduct('104654', 'Tops', 'tops', { swapFrontBack: true }),
  buildProduct('104655', 'Tops', 'tops'),
  buildProduct('104656', 'Tops', 'tops', { swapFrontBack: true }),
  buildProduct('104657', 'Tops', 'tops'),
  buildProduct('104658', 'Tops', 'tops'),
  buildProduct('104672', 'Tops', 'tops', { swapFrontBack: true }),
  buildProduct('104694', 'Tops', 'tops', { swapFrontBack: true }),
  buildProduct('104740', 'Tops', 'tops'),
  buildProduct('104752', 'Tops', 'tops'),
  buildProduct('104756', 'Tops', 'tops'),
  buildProduct('104770', 'Tops', 'tops'),
  buildProduct('104771', 'Tops', 'tops'),
  buildProduct('104778', 'Tops', 'tops'),
  buildProduct('104785', 'Tops', 'tops'),
  buildProduct('104786', 'Tops', 'tops'),
  buildProduct('104841', 'Tops', 'tops'),
  buildProduct('104842', 'Tops', 'tops'),
  buildProduct('104914', 'Tops', 'tops'),

  // Dress (2)
  buildProduct('104422', 'Dress', 'dresses'),
  buildProduct('104729', 'Dress', 'dresses', { swapFrontBack: true }),
]

export const productCatalogCategories: ProductCatalogCategory[] = [
  {
    title: 'Shirt',
    slug: 'shirts',
    singular: 'Shirt',
    products: products.filter((item) => item.category === 'Shirt'),
  },
  {
    title: 'Tops',
    slug: 'tops',
    singular: 'Top',
    products: products.filter((item) => item.category === 'Tops'),
  },
  {
    title: 'Dress',
    slug: 'dresses',
    singular: 'Dress',
    products: products.filter((item) => item.category === 'Dress'),
  },
  {
    title: 'Skirts',
    slug: 'skirts',
    singular: 'Skirt',
    products: products.filter((item) => item.category === 'Skirts'),
  },
]

export const featuredHeroProducts: ProductItem[] = [
  products.find((item) => item.id === '104422')!,
  products.find((item) => item.id === '104773')!,
  products.find((item) => item.id === '104654')!,
  products.find((item) => item.id === '104729')!,
]

export function getProductCatalogCategory(slug: string) {
  return productCatalogCategories.find((category) => category.slug === slug)
}

/** Return all unique garments associated with the given Print ID (trimmed, case-insensitive). */
export function getGarmentsByPrintId(printId: string): ProductItem[] {
  const normalized = printId.trim().toUpperCase()
  if (!normalized) return []

  return products.filter((item) =>
    item.printIds?.some((id) => id.trim().toUpperCase() === normalized),
  )
}

/** Return a plain object mapping normalized (trimmed, uppercase) Print ID -> linked garment count. */
export function getGarmentCountByPrintId(): Record<string, number> {
  const counts: Record<string, number> = {}

  for (const item of products) {
    if (!item.printIds) continue
    const uniqueIds = new Set(
      item.printIds.map((id) => id.trim().toUpperCase()).filter(Boolean),
    )
    for (const normalized of uniqueIds) {
      counts[normalized] = (counts[normalized] ?? 0) + 1
    }
  }

  return counts
}
