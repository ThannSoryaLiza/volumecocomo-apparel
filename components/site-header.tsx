'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-6 px-4 sm:h-18 sm:px-5 lg:px-8">
        <Link href="/" className="shrink-0 transition-opacity hover:opacity-90" aria-label="VolumeCocomo Apparel home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'whitespace-nowrap text-sm font-medium transition-colors hover:text-primary',
                    isActive(link.href)
                      ? 'text-primary underline decoration-accent decoration-2 underline-offset-8'
                      : 'text-muted-foreground',
                  )}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            aria-current={isActive('/contact') ? 'page' : undefined}
            className="hidden whitespace-nowrap rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-secondary xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background/95 backdrop-blur-md xl:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-5">
            {navLinks.map((link) => {
              const isExternal = link.href.startsWith('http')

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between border-b border-border/70 py-3.5 text-base font-medium transition-colors',
                      isActive(link.href) ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive(link.href) && <span className="size-2 rounded-full bg-accent" aria-hidden="true" />}
                  </Link>
                </li>
              )
            })}
            <li className="pt-4 pb-2 sm:hidden">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Contact & Request a Quote
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
