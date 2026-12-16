import type { Metadata } from 'next'
import { Shop } from '@/components/shop'

export const metadata: Metadata = {
  title: 'Shop',
  description:
    'Explore a sample collection of women’s apparel from VulomeCocomo. Browse tops, dresses, shirts and skirts.',
}

export default function ShopPage() {
  return <Shop />
}
