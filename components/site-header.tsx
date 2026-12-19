'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, shopUrl } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-[88rem] items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="VolumeCocomo Apparel home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-5">
            {navLinks.slice(0, -1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'whitespace-nowrap text-sm font-medium transition-colors hover:text-primary',
                    isActive(link.href) ? 'text-primary underline decoration-accent decoration-2 underline-offset-8' : 'text-muted-foreground',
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
          <a
            href={shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap rounded-md border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 sm:inline-flex"
          >
            Shop Now
          </a>
          <Link
            href="/contact"
            aria-current={isActive('/contact') ? 'page' : undefined}
            className="hidden whitespace-nowrap rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border xl:hidden"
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
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t bg-background xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3">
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
                      'block border-b py-3 text-base font-medium',
                      isActive(link.href) ? 'text-primary' : 'text-muted-foreground',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
