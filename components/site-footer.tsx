import Link from 'next/link'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { company, navLinks, sizeGroups } from '@/lib/site-data'
import { FASHION_SHOP_URL } from '@/lib/product-catalog'

const capabilities = [
  'Pattern & CAD Development',
  'In-House Sample Room',
  'Automated Cutting',
  'Knit & Woven Production',
  'AQL 2.5 Quality Control',
]

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-primary text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.15fr] lg:gap-12 lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <Link href="/" aria-label={company.name} className="group flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-accent">
              {company.shortName}
            </span>
            <span className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
              Apparel Inc.
            </span>
            <span className="mt-3 h-0.5 w-10 bg-accent transition-all duration-300 group-hover:w-14" aria-hidden="true" />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-slate-300">
            Full-package women&apos;s wear manufacturer in Phnom Penh, Cambodia (Est. 2006), serving global brands across Missy, Petit, and Plus fits.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Get in touch <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <a
              href={FASHION_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              E-Commerce <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-accent">Company</h2>
          <ul className="mt-5 flex flex-col gap-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center text-slate-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="inline-flex items-center text-slate-300 transition-colors hover:text-white"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-accent">Capabilities</h2>
          <ul className="mt-5 flex flex-col gap-2.5 text-sm">
            {capabilities.map((capability) => (
              <li key={capability}>
                <Link
                  href="/factory-profile"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {capability}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-7 font-display text-xs font-semibold uppercase tracking-widest text-accent">Size Groups</h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
            {sizeGroups.map((group) => (
              <li key={group.name}>
                <Link
                  href="/products#product-styles"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200 transition-colors hover:border-accent/50 hover:text-white"
                >
                  <span className="font-medium">{group.label.trim()}</span>
                  <span className="text-slate-400">({group.range})</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-accent">Contact</h2>
          <address className="mt-5 flex flex-col gap-4 text-sm not-italic text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <p className="leading-relaxed">{company.location}</p>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                {company.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="font-medium text-accent transition-colors hover:text-white"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="inline-flex max-w-full items-center gap-2">
                <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="whitespace-nowrap text-[13px] font-semibold text-white sm:text-sm">
                  {company.phones.map((phone, index) => (
                    <span key={phone}>
                      {index > 0 && <span className="mx-2" aria-hidden="true">/</span>}
                      <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:text-slate-300">
                        {phone}
                      </a>
                    </span>
                  ))}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-slate-300">{company.hours}</p>
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {company.name} All rights reserved.</p>
          <p>Made in Cambodia · Shipping worldwide</p>
        </div>
      </div>
    </footer>
  )
}
