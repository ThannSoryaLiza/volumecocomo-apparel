export type ProductCategoryName = 'Shirt' | 'Tops' | 'Dress' | 'Skirts'

export type ProductCategorySlug = 'shirts' | 'tops' | 'dresses' | 'skirts'

export type ProductView = {
  label: 'Front View' | 'Back View' | 'Right Side View' | 'Left Side View'
  src: string
}

export type ProductItem = {
  id: string
  /** Leave empty until official garment names are provided (do not invent names). */
  name?: string
  style?: string
  color?: string
  description?: string
  printNo?: string
  registerNo?: string
  applyNo?: string
  totalBalance?: number
  totalBalanceAmt?: number
  unitPrice?: number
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
    style?: string
    color?: string
    description?: string
    printNo?: string
    registerNo?: string
    applyNo?: string
    totalBalance?: number
    totalBalanceAmt?: number
    unitPrice?: number
    /** Associated Print IDs (one or more). */
    printIds?: string[]
    /** Optional single image path when 4-view webp assets are not available. */
    singleImage?: string
  },
): ProductItem {
  const prefix = encodeURIComponent(options?.filePrefix ?? id)
  const frontFile = options?.swapFrontBack ? `${prefix}-2.webp` : `${prefix}-1.webp`
  const backFile = options?.swapFrontBack ? `${prefix}-1.webp` : `${prefix}-2.webp`

  const views: ProductView[] = options?.singleImage
    ? [{ label: 'Front View', src: options.singleImage }]
    : [
        { label: 'Front View', src: `/products/${frontFile}` },
        { label: 'Back View', src: `/products/${backFile}` },
        { label: 'Right Side View', src: `/products/${prefix}-3.webp` },
        { label: 'Left Side View', src: `/products/${prefix}-4.webp` },
      ]

  return {
    id,
    name: options?.name,
    style: options?.style,
    color: options?.color,
    description: options?.description,
    printNo: options?.printNo,
    registerNo: options?.registerNo,
    applyNo: options?.applyNo,
    totalBalance: options?.totalBalance,
    totalBalanceAmt: options?.totalBalanceAmt,
    unitPrice: options?.unitPrice,
    printIds: options?.printIds,
    category,
    categorySlug,
    frontImage: views[0].src,
    views,
  }
}

const localProducts: ProductItem[] = [
  {
    id: '107950',
    name: 'Black & Light Taupe Top',
    style: '3DY001G92787A',
    color: 'BLACK-LTAUPE',
    registerNo: '32-2009-0039775',
    description: 'A black and light taupe top with a softly styled silhouette and a coordinated multi-view garment presentation.',
    printNo: '001G',
    printIds: ['001G'],
    category: 'Tops',
    categorySlug: 'tops',
    frontImage: '/products/107950.webp',
    views: [
      { label: 'Front View', src: '/products/107950.webp' },
      { label: 'Front View', src: '/products/107950-1.webp' },
      { label: 'Back View', src: '/products/107950-2.webp' },
      { label: 'Right Side View', src: '/products/107950-3.webp' },
    ],
  },
  {
    id: '107023',
    name: 'Denim-Toned Top',
    style: '6DY331L94572G',
    color: 'DENI',
    registerNo: '10-3776-3000000',
    description: 'A denim-toned top with a relaxed silhouette and a coordinated multi-view garment presentation.',
    printNo: '331L',
    printIds: ['331L'],
    category: 'Tops',
    categorySlug: 'tops',
    frontImage: '/products/107023.webp',
    views: [
      { label: 'Front View', src: '/products/107023.webp' },
      { label: 'Back View', src: '/products/107023-1.jpg' },
      { label: 'Right Side View', src: '/products/107023-2.webp' },
      { label: 'Left Side View', src: '/products/107023-3.webp' },
    ],
  },
  buildProduct('105168', 'Tops', 'tops', { name: 'Navy & Ivory Denim Print Top', style: '3DY5B7593094C', color: 'NAVY-DENMIVO', description: 'Vertical navy, denim, and ivory brushstrokes lend fluid movement to this relaxed top with roll-tab sleeves.', printNo: '5B75', printIds: ['5B75'], registerNo: '00-0000-1571808', applyNo: '0-1-1497-3040561-00', totalBalance: 8, totalBalanceAmt: 42.4, unitPrice: 5.3 }),
  buildProduct('105185', 'Tops', 'tops', { name: 'Espresso & Ivory Floral Tunic', style: '6DY7A0293094C', color: 'WHTASP-COFEB', description: 'Warm animal spots give this button-front top a bold look, balanced by a softly gathered lower panel.', printNo: '7A02', printIds: ['7A02'], registerNo: '00-0000-1553312', applyNo: '0-1-1457-9970358-00', totalBalance: 1, totalBalanceAmt: 5.75, unitPrice: 5.75 }),
  buildProduct('105196', 'Tops', 'tops', { name: 'Black & Bone Brushstroke Top', style: '3DY00Y693094C', color: 'BLACK-BONE', description: 'High-contrast black and ivory brushstrokes bring graphic energy to this relaxed button-front silhouette.', printNo: '00Y6', printIds: ['00Y6'], registerNo: '00-0000-1515889', applyNo: '0-1-1307-9093165-00', totalBalance: 1, totalBalanceAmt: 5.3, unitPrice: 5.3 }),
  buildProduct('105242', 'Tops', 'tops', { name: 'Black & Red Botanical Split-Neck Top', style: '3DY7A0593094C', color: 'BLACK-TNGRED', description: 'A vivid red botanical print stands out against dark accents, with a split neckline and softly gathered shape.', printNo: '7A05', printIds: ['7A05'], registerNo: '00-0000-1553501', applyNo: '0-1-1457-9937105-00', totalBalance: 1, totalBalanceAmt: 5.3, unitPrice: 5.3 }),
  buildProduct('105304', 'Tops', 'tops', { name: 'Black & Ivory Floral Gathered Top', style: '6DY0B2293094C', color: 'BLACK-BRNIVO', description: 'Cream blossoms soften the dark floral ground, while the button front and gathered waist keep the shape easy.', printNo: '0B22', printIds: ['0B22'], registerNo: '00-0000-1565466', applyNo: '0-1-1492-6634371-00', totalBalance: 1, totalBalanceAmt: 5.75, unitPrice: 5.75 }),
  buildProduct('105883', 'Tops', 'tops', { name: 'Black & Peach Pintuck Floral Blouse', style: '3AJC9B3193893B', color: 'BLK-PCHBIVOR', description: 'Light floral details and fine front pintucks add a polished touch to this dark, relaxed blouse.', printNo: '9B31', printIds: ['9B31'], registerNo: '00-0000-1571819', applyNo: '0-1-1505-3521301-00', totalBalance: 1, totalBalanceAmt: 8.6, unitPrice: 8.6 }),
  buildProduct('105970', 'Tops', 'tops', { name: 'Cream & Almond Palm Print Blouse', style: '9DY5B8093094C', color: 'CREAM-MNKALM', description: 'A warm city-and-palm motif gives this cream button-front blouse a distinctive, travel-inspired character.', printNo: '5B80', printIds: ['5B80'], registerNo: '00-0000-1571808', applyNo: '0-1-1497-3040561-00', totalBalance: 1, totalBalanceAmt: 5.35, unitPrice: 5.35 }),
  buildProduct('106648', 'Tops', 'tops', { name: 'Pale Blue Floral Pintuck Top', style: '6D0P5A1091111E', color: 'HERTIABLU-WH', description: 'A pale blue floral print and delicate front pintucks give this button-front top a fresh, airy feel.', printNo: '5A10', printIds: ['5A10'], registerNo: '00-0000-1548388', applyNo: '0-1-1449-5932355-00', totalBalance: 2, totalBalanceAmt: 13.9, unitPrice: 6.95 }),
  buildProduct('107331', 'Tops', 'tops', { name: 'Espresso & Ivory Oversized Floral Top', style: '6DY7A0294656', color: 'WHTASP-COFEB', description: 'Oversized blooms bring bright color to a simple short-sleeve top with a clean, easy shape.', printNo: '7A02', printIds: ['7A02'], registerNo: '00-0000-1553312', applyNo: '0-1-1457-9970358-00', totalBalance: 10, totalBalanceAmt: 53, unitPrice: 5.3 }),
  buildProduct('107819', 'Tops', 'tops', { name: 'Black & Cream Blossom Top', style: '3DY0B2093457A', color: 'BLK-SIERALMN', description: 'Small cream blossoms pop against black, with a button-front neckline and subtle front detailing.', printNo: '0B20', printIds: ['0B20'], registerNo: '00-0000-1565466', applyNo: '0-1-1492-6634371-00', totalBalance: 1, totalBalanceAmt: 5.4, unitPrice: 5.4 }),
]

export const products: ProductItem[] = localProducts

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
  '105185',
  '105196',
  '105242',
  '105970',
].flatMap((id) => {
  const product = products.find((item) => item.id === id)
  return product ? [product] : []
})

export function getProductCatalogCategory(slug: string) {
  return productCatalogCategories.find((category) => category.slug === slug)
}

export function getProductById(id: string) {
  const normalizedId = id.trim()
  return products.find((product) => product.id === normalizedId)
}

/** Return all unique garments associated with the given Print ID (trimmed, case-insensitive). */
export function getGarmentsByPrintId(printId: string): ProductItem[] {
  const normalized = printId.trim().toUpperCase()
  if (!normalized) return []

  return products.filter((item) =>
    item.printIds?.some((id) => id.trim().toUpperCase() === normalized),
  )
}

export const FASHION_SHOP_URL = 'https://vulomecocomo-fashion.vercel.app/'

export function getGarmentEcommerceId(product: Pick<ProductItem, 'id'>): string {
  return product.id.split('-')[0].trim()
}

export function getFashionProductUrl(productId: string): string {
  const url = new URL(FASHION_SHOP_URL)
  url.searchParams.set('product', productId.trim())
  return url.toString()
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
