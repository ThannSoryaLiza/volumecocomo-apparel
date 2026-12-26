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

function formatCategoryName(category: string): string {
  const normalized = category.trim().replace(/\s+/g, ' ')
  if (!normalized || normalized.toLowerCase() === 'null' || normalized.toLowerCase() === 'uncategorized') {
    return 'Other'
  }

  return normalized
    .toLowerCase()
    .replace(/(^|[\s&/-])([a-z])/g, (_match, separator: string, letter: string) => `${separator}${letter.toUpperCase()}`)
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
  ...Array.from(new Set(printDesigns.map((print) => print.category))).sort((a, b) => a.localeCompare(b)),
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