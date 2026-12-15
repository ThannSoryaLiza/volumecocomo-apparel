import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { categories, company, navLinks } from '@/lib/site-data'
import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="stitch-border" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-5">
          <Logo inverted />
          <p className="text-sm leading-relaxed text-primary-foreground/75">
            A women’s wear garment manufacturer in Cambodia, producing tops, dresses, shirts and skirts in Missy, Petite and Plus
            sizes for brands and retailers worldwide.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">Company</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary-foreground/80 hover:text-primary-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">Products</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/products/${category.slug}`} className="text-primary-foreground/80 hover:text-primary-foreground">
                  {category.name}
                </Link>
              </li>
            ))}
            <li className="pt-2 text-primary-foreground/60">Missy · Petite · Plus Size</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">Contact</h2>
          <ul className="mt-5 flex flex-col gap-4 text-sm text-primary-foreground/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              {company.location}
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                {company.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="block hover:text-primary-foreground">
                    {email}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                {company.phones.map((phone) => (
                  <p key={phone}>{phone}</p>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:justify-between lg:px-8">
          <p>© 2026 {company.name} All rights reserved.</p>
          <p>Made in Cambodia · Shipping worldwide</p>
        </div>
      </div>
    </footer>
  )
}
