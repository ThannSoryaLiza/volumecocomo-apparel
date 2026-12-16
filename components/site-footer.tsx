import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { categories, company, navLinks } from '@/lib/site-data'
import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-primary text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-16 lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <Link href="/" aria-label={company.name} className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-white">{company.shortName}</span>
            <span className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
              Apparel Inc.
            </span>
            <span className="mt-3 h-0.5 w-10 bg-accent" aria-hidden="true" />
          </Link>
          <p className="text-sm leading-relaxed text-slate-300">
            Full-package women's wear manufacturer in Phnom Penh, Cambodia. (Est 2006)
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
              <a href={`mailto:${company.email}`} className="hover:text-primary-foreground">
                {company.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              {company.phone}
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
