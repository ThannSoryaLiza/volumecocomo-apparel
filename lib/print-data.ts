export type PrintDesign = {
  slug: string
  name: string
  category: string
  image: string
  alt: string
  description: string
}

export const printDesigns: PrintDesign[] = [
  {
    slug: 'yellow-floral',
    name: 'Yellow Floral',
    category: 'Floral',
    image: '/images/facture1.jpg',
    alt: 'Bold yellow floral artwork with black and white accents',
    description: 'A bold floral artwork with oversized yellow blooms and expressive black accents.',
  },
  {
    slug: 'paisley-botanical',
    name: 'Paisley Botanical',
    category: 'Paisley',
    image: '/images/facture2.jpg',
    alt: 'Detailed paisley and botanical artwork in warm earth tones',
    description: 'A detailed paisley-inspired artwork with botanical forms in warm, natural tones.',
  },
  {
    slug: 'rose-garden',
    name: 'Rose Garden',
    category: 'Floral',
    image: '/images/facture3.jpg',
    alt: 'Pink rose artwork on a dark background',
    description: 'A large-scale rose artwork in soft pink tones against a dark background.',
  },
  {
    slug: 'classic-botanical',
    name: 'Classic Botanical',
    category: 'Classic',
    image: '/images/facture4.jpg',
    alt: 'Ivory botanical artwork on a deep red background',
    description: 'A classic botanical motif in ivory against a deep red ground.',
  },
]

export const printCategories = ['All Prints', ...new Set(printDesigns.map((print) => print.category))]

export function getPrintDesign(slug: string): PrintDesign | undefined {
  return printDesigns.find((print) => print.slug === slug)
}
