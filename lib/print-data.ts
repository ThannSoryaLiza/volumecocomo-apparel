import { printDesigns as generatedPrintDesigns } from './print-catalog.generated'

export type PrintDesign = {
  printId: string
  registerNo: string
  color: string
  category: string
  garmentTypeDescription: string
  image: string
  imageFileName?: string
  alt: string
}

const printImageBaseUrl = process.env.NEXT_PUBLIC_PRINT_IMAGE_BASE_URL?.trim().replace(/\/+$/, '')

const EMPTY_CATEGORY_VALUES = new Set(['null', 'uncategorized', 'none', 'n/a', 'na', '-', 'unknown'])

function formatCategoryName(category: string): string {
  const normalized = category.trim().replace(/\s+/g, ' ')
  if (!normalized || EMPTY_CATEGORY_VALUES.has(normalized.toLowerCase())) {
    return 'Other'
  }

  return normalized
    .toLowerCase()
    .replace(/(^|[\s&/-])([a-z])/g, (_match, separator: string, letter: string) => `${separator}${letter.toUpperCase()}`)
}

export function sortPrintCategories(categories: Iterable<string>): string[] {
  return Array.from(new Set(categories)).sort((a, b) => {
    if (a === 'Other') return 1
    if (b === 'Other') return -1
    return a.localeCompare(b)
  })
}

export const printDesigns: PrintDesign[] = generatedPrintDesigns.map((print) => ({
  ...print,
  image: printImageBaseUrl && print.imageFileName
    ? `${printImageBaseUrl}/${encodeURIComponent(print.imageFileName)}`
    : print.image.trim(),
  printId: print.printId.trim(),
  registerNo: print.registerNo.trim(),
  color: print.color.trim(),
  category: formatCategoryName(print.category),
  garmentTypeDescription: print.garmentTypeDescription.trim() || 'N/A',
}))

export const printCategories = [
  'All Prints',
  ...sortPrintCategories(printDesigns.map((print) => print.category)),
]

export function getPrintDesign(printId: string, color?: string): PrintDesign | undefined {
  const normalizedPrintId = printId.trim().toUpperCase()
  const matchingPrints = printDesigns.filter((print) => print.printId.toUpperCase() === normalizedPrintId)
  if (!color?.trim()) return matchingPrints[0]
  const normalizedColor = color.trim().toUpperCase()
  return matchingPrints.find((print) => print.color.toUpperCase() === normalizedColor)
}

export function getPrintDetailHref(print: Pick<PrintDesign, 'printId' | 'color'>): string {
  return `/print/${encodeURIComponent(print.printId)}?color=${encodeURIComponent(print.color)}`
}