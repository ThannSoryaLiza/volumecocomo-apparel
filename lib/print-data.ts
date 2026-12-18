import { printDesigns } from './print-catalog.generated'

export type PrintDesign = {
  printId: string
  color: string
  garment: string
  category: string
  image: string
  alt: string
}

export { printDesigns }

export const printCategories = ['All Prints', ...new Set(printDesigns.map((print) => print.category))]

export function getPrintDesign(printId: string): PrintDesign | undefined {
  return printDesigns.find((print) => print.printId === printId)
}
