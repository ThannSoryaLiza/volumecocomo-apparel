import { printDesigns as generatedPrintDesigns } from './print-catalog.generated'

export type PrintDesign = {
  printId: string
  registerNo: string
  color: string
  category: string
  garmentTypeDescription: string
  image: string
  alt: string
}

function formatCategoryName(category: string): string {
  return category
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/(^|[\s&/-])([a-z])/g, (_match, separator: string, letter: string) => `${separator}${letter.toUpperCase()}`)
}

export const printDesigns: PrintDesign[] = generatedPrintDesigns.map((print) => ({
  ...print,
  image: print.image.trim(),
  printId: print.printId.trim(),
  registerNo: print.registerNo.trim(),
  color: print.color.trim(),
  category: formatCategoryName(print.category) || 'Uncategorized',
  garmentTypeDescription: print.garmentTypeDescription.trim(),
}))

export const printCategories = [
  'All Prints',
  ...Array.from(new Set(printDesigns.map((print) => print.category))).sort((a, b) => a.localeCompare(b)),
]

export function getPrintDesign(printId: string): PrintDesign | undefined {
  return printDesigns.find((print) => print.printId === printId)
}
