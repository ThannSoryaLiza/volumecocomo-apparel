import { getActualGarments, type ActualDress } from '@/lib/actual-dresses'
import {
  productCatalogCategories,
  products as localProducts,
  type ProductCatalogCategory,
  type ProductCategoryName,
  type ProductCategorySlug,
  type ProductItem,
} from '@/lib/product-catalog'

const dressCopyByColor: Record<string, { name: string; description: string }> = {
  'BPNK-BLTHCRM': {
    name: 'Pink & Neutral Dress',
    description: 'Pink and neutral tones create a versatile color story for this dress style.',
  },
  'NAVY-LILTE': {
    name: 'Navy & Lilac Dress',
    description: 'A deep navy base with lilac accents gives this style a composed, easy-to-coordinate look.',
  },
  'CREAM-FUSRUS': {
    name: 'Cream, Fuchsia & Rust Dress',
    description: 'Cream balances vivid fuchsia and warm rust tones for a confident color story.',
  },
  'WHITE-BLACK': {
    name: 'Black & White Dress',
    description: 'A crisp black and white palette keeps this style clean and versatile.',
  },
  'BLACK-SVILLA': {
    name: 'Black Contrast Dress',
    description: 'A dark palette with a contrasting accent gives this dress style a refined finish.',
  },
}

const CATEGORY_MAP: Record<string, { category: ProductCategoryName; categorySlug: ProductCategorySlug; label: string }> = {
  TOP: { category: 'Tops', categorySlug: 'tops', label: 'Top' },
  TOPS: { category: 'Tops', categorySlug: 'tops', label: 'Top' },
  SHIRT: { category: 'Shirt', categorySlug: 'shirts', label: 'Shirt' },
  SHIRTS: { category: 'Shirt', categorySlug: 'shirts', label: 'Shirt' },
  DRESS: { category: 'Dress', categorySlug: 'dresses', label: 'Dress' },
  DRESSES: { category: 'Dress', categorySlug: 'dresses', label: 'Dress' },
  SKIRT: { category: 'Skirts', categorySlug: 'skirts', label: 'Skirt' },
  SKIRTS: { category: 'Skirts', categorySlug: 'skirts', label: 'Skirt' },
}

const PLACEHOLDER_IMAGE = '/images/dress-photo-placeholder.svg'
const HIDDEN_PRODUCT_IDS = new Set(['106415-3AJC813J93421H-NAVY-LILTE'])

function mapDbGarmentToProduct(row: ActualDress): ProductItem | null {
  const printNo = row.printno?.trim()
  if (!printNo) return null

  const mapped = CATEGORY_MAP[row.category.trim().toUpperCase()]
  if (!mapped) return null

  const cutno = row.cutno.trim()
  const style = row.style.trim()
  const color = row.color.trim()
  const id = mapped.category === 'Dress' ? [cutno, style, color].join('-') : cutno

  const copy =
    mapped.category === 'Dress'
      ? dressCopyByColor[color.toUpperCase()] ?? {
          name: `${mapped.label} ${cutno}`,
          description: `An original ${mapped.label.toLowerCase()} style in ${color}, shown with its matching model views.`,
        }
      : {
          name: `${mapped.label} ${cutno}`,
          description: `An original ${mapped.label.toLowerCase()} style in ${color}, identified by style ${style}.`,
        }

  return {
    id,
    name: copy.name,
    description: copy.description,
    style,
    color,
    printNo,
    printIds: [printNo],
    registerNo: row.RegisterNo?.trim() || undefined,
    category: mapped.category,
    categorySlug: mapped.categorySlug,
    frontImage: row.local_image ?? PLACEHOLDER_IMAGE,
    views: row.local_images.length ? row.local_images : [{ label: 'Front View', src: PLACEHOLDER_IMAGE }],
  }
}

export function getGarmentPrintStyleIds(product: Pick<ProductItem, 'printIds' | 'printNo' | 'style'>): string[] {
  const candidates = new Set<string>()
  for (const id of product.printIds ?? []) {
    const normalized = id.trim().toUpperCase()
    if (normalized) candidates.add(normalized)
  }
  if (product.printNo?.trim()) {
    candidates.add(product.printNo.trim().toUpperCase())
  }
  if (product.style?.trim()) {
    candidates.add(product.style.trim().toUpperCase())
  }
  return Array.from(candidates)
}

export function doesGarmentMatchPrint(product: Pick<ProductItem, 'printIds' | 'printNo' | 'style'>, printId: string): boolean {
  const normalizedPrintId = printId.trim().toUpperCase()
  if (!normalizedPrintId) return false
  return getGarmentPrintStyleIds(product).includes(normalizedPrintId)
}

export async function getMergedCatalog(): Promise<{
  categories: ProductCatalogCategory[]
  products: ProductItem[]
  dbLoadError: boolean
}> {
  let dbLoadError = false
  const dbRows = await getActualGarments().catch((error) => {
    console.error('Could not load garment products from DevDB:', error)
    dbLoadError = true
    return []
  })

  const localByCutno = new Set(localProducts.map((item) => item.id.trim().toUpperCase()))
  const localByStyleColor = new Set(
    localProducts.map((item) => `${(item.style ?? '').trim().toUpperCase()}::${(item.color ?? '').trim().toUpperCase()}`),
  )

  const dbProductsByCategory = new Map<ProductCategorySlug, ProductItem[]>()
  for (const row of dbRows) {
    const mapped = mapDbGarmentToProduct(row)
    if (!mapped) continue

    const cutKey = row.cutno.trim().toUpperCase()
    const styleColorKey = `${(mapped.style ?? '').trim().toUpperCase()}::${(mapped.color ?? '').trim().toUpperCase()}`
    if (localByCutno.has(cutKey) || localByStyleColor.has(styleColorKey)) continue

    const list = dbProductsByCategory.get(mapped.categorySlug) ?? []
    list.push(mapped)
    dbProductsByCategory.set(mapped.categorySlug, list)
  }

  for (const list of dbProductsByCategory.values()) {
    list.sort(
      (a, b) =>
        Number(b.frontImage !== PLACEHOLDER_IMAGE) - Number(a.frontImage !== PLACEHOLDER_IMAGE),
    )
  }

  const categories: ProductCatalogCategory[] = productCatalogCategories.map((category) => {
    const extra = dbProductsByCategory.get(category.slug) ?? []
    return {
      ...category,
      products: [...category.products, ...extra],
    }
  })

  const visibleCategories = categories.map((category) => ({
    ...category,
    products: category.products.filter((product) => !HIDDEN_PRODUCT_IDS.has(product.id)),
  }))
  const products = visibleCategories.flatMap((category) => category.products)
  return { categories: visibleCategories, products, dbLoadError }
}

export async function getMergedProductById(id: string): Promise<ProductItem | undefined> {
  const normalized = id.trim()
  if (!normalized) return undefined
  const { products } = await getMergedCatalog()
  return (
    products.find((item) => item.id === normalized) ??
    products.find((item) => item.id.split('-')[0] === normalized)
  )
}

export async function getMatchingGarmentsForPrint(printId: string): Promise<ProductItem[]> {
  const normalized = printId.trim().toUpperCase()
  if (!normalized) return []
  const { products } = await getMergedCatalog()
  return products.filter((item) => doesGarmentMatchPrint(item, normalized))
}

export async function getMergedGarmentCountByPrintId(): Promise<Record<string, number>> {
  const { products } = await getMergedCatalog()
  const counts: Record<string, number> = {}
  for (const item of products) {
    const uniqueIds = new Set(getGarmentPrintStyleIds(item))
    for (const normalized of uniqueIds) {
      counts[normalized] = (counts[normalized] ?? 0) + 1
    }
  }
  return counts
}
