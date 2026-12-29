import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { company, navLinks, sizeGroups } from '@/lib/site-data'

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
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:py-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-16 lg:px-8">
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
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-[#c8a75e]">Company</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-300 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-[#c8a75e]">Capabilities</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm text-slate-300">
            {capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>

          <h2 className="mt-7 font-display text-xs font-semibold uppercase tracking-widest text-[#c8a75e]">Size Groups</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-slate-300">
            {sizeGroups.map((group) => (
              <li key={group.name} className="flex flex-wrap items-baseline gap-x-2">
                <span>{group.label}</span>
                <span className="text-slate-400">({group.range})</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-[#c8a75e]">Contact</h2>
          <address className="mt-5 flex flex-col gap-5 text-sm not-italic text-slate-300">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#c8a75e]" aria-hidden="true" />
              <p>{company.location}</p>
            </div>
            <div className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-[#c8a75e]" aria-hidden="true" />
              <div className="flex flex-col gap-2">
                {company.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="font-medium text-[#c8a75e] hover:text-white">
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="inline-flex max-w-full items-center gap-2">
                <Phone className="size-4 shrink-0 text-[#c8a75e]" aria-hidden="true" />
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
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:justify-between lg:px-8">
          <p>© 2026 {company.name} All rights reserved.</p>
          <p>Made in Cambodia · Shipping worldwide</p>
        </div>
      </div>
    </footer>
  )
}
