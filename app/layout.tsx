import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { PublicShell } from '@/components/public-shell'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'VolumenCocomo Apparel Inc. | Women’s Garment Manufacturer in Cambodia',
    template: '%s | VolumenCocomo Apparel Inc.',
  },
  description:
    'VolumenCocomo Apparel Inc. is a Cambodian garment factory producing women’s tops, dresses, shirts and skirts in Missy, Petite and Plus sizes for international brands and retailers.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/images/logo.jpg', type: 'image/jpeg' }],
    shortcut: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#1b2a52',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        <PublicShell>{children}</PublicShell>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
