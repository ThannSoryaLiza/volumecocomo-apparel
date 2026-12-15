'use client'

import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Activity,
  BarChart3,
  Building2,
  ChevronDown,
  ExternalLink,
  Factory,
  FileText,
  Handshake,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  Shield,
  Ship,
  Store,
  UserCog,
  Users,
  X,
} from 'lucide-react'
import type { AdminUser } from '@/lib/auth'
import { hasPermission, type ModuleKey } from '@/lib/permissions'
import { cn } from '@/lib/utils'
import { ProfileModal } from './profile-modal'

type NavItem = {
  href: string
  label: string
  module: ModuleKey
  icon: React.ComponentType<{ className?: string }>
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Main',
    items: [{ href: '/admin', label: 'Dashboard', module: 'dashboard', icon: LayoutDashboard }],
  },
  {
    title: 'Website Management',
    items: [
      { href: '/admin/pages', label: 'Website Pages', module: 'pages', icon: FileText },
      { href: '/admin/media', label: 'Media Library', module: 'media', icon: ImageIcon },
      { href: '/admin/products', label: 'Products & Collections', module: 'products', icon: Package },
      { href: '/admin/factory-profile', label: 'Factory Profile', module: 'factory_profile', icon: Factory },
      { href: '/admin/partnerships', label: 'Partnerships', module: 'partnerships', icon: Handshake },
      { href: '/admin/showroom', label: 'Showroom', module: 'showroom', icon: Store },
      { href: '/admin/logistics', label: 'Logistics & Transit Times', module: 'logistics', icon: Ship },
    ],
  },
  {
    title: 'Customer Management',
    items: [
      { href: '/admin/inquiries', label: 'Customer Inquiries', module: 'inquiries', icon: Inbox },
      { href: '/admin/business-partners', label: 'Business Partners', module: 'business_partners', icon: Building2 },
      { href: '/admin/contact-messages', label: 'Contact Messages', module: 'contact_messages', icon: MessageSquare },
    ],
  },
  {
    title: 'System Management',
    items: [
      { href: '/admin/users', label: 'User Management', module: 'users', icon: Users },
      { href: '/admin/roles', label: 'Roles & Permissions', module: 'roles', icon: Shield },
      { href: '/admin/reports', label: 'Reports & Analytics', module: 'reports', icon: BarChart3 },
      { href: '/admin/activity-logs', label: 'Activity Logs', module: 'activity_logs', icon: Activity },
      { href: '/admin/settings', label: 'Settings', module: 'settings', icon: Settings },
    ],
  },
]

export function AdminShell({ user, children }: { user: AdminUser; children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [profileModalOpen, setProfileModalOpen] = useState(false)

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  const allItems = NAV_GROUPS.flatMap((g) => g.items)
  const activeItem =
    allItems.find((i) => (i.href === '/admin' ? pathname === '/admin' : pathname.startsWith(i.href))) ||
    allItems[0]

  const sidebarContent = (
    <div className="flex h-full flex-col bg-primary text-primary-foreground">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link href="/admin" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
          <Image
            src="/images/logo.jpg"
            alt=""
            aria-hidden="true"
            width={36}
            height={36}
            className="size-9 rounded-md object-contain"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight">VolumeCocomo</span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-primary-foreground/70">
              Admin Console
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-md p-1.5 text-primary-foreground/70 hover:bg-white/10 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="stitch-border opacity-70" />

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Admin navigation">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) => hasPermission(user.permissions, item.module, 'view'))
          if (visibleItems.length === 0) return null
          return (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/55">
                {group.title}
              </p>
              <ul className="space-y-1">
                {visibleItems.map((item) => {
                  const Icon = item.icon
                  const isActive = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-accent text-accent-foreground shadow-xs'
                            : 'text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground',
                        )}
                      >
                        <Icon className="size-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg bg-white/5 px-3 py-2.5 text-xs text-primary-foreground/75">
          <p className="font-semibold text-primary-foreground">Phnom Penh SEZ</p>
          <p className="mt-0.5 truncate">Signed in as {user.roleName}</p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-foreground/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-72 max-w-[85vw]">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-card px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-md border p-2 text-foreground hover:bg-secondary lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </button>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                VolumenCocomo Apparel Inc.
              </p>
              <h1 className="font-display text-base font-bold text-foreground sm:text-lg">
                {activeItem?.label || 'Admin Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:text-sm"
            >
              <ExternalLink className="size-4 text-primary" />
              <span className="hidden sm:inline">View Website</span>
            </Link>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="flex items-center gap-2.5 rounded-lg border bg-background px-2.5 py-1.5 text-left transition-colors hover:bg-secondary"
              >
                <img
                  src={user.avatarUrl || '/placeholder-user.jpg'}
                  alt={user.name}
                  className="size-8 rounded-full border object-cover"
                />
                <div className="hidden text-xs leading-tight md:block">
                  <p className="font-semibold text-foreground">{user.name}</p>
                  <p className="text-[11px] font-medium text-primary">{user.roleName}</p>
                </div>
                <ChevronDown className="size-4 text-muted-foreground" />
              </button>

              {profileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setProfileMenuOpen(false)} />
                  <div className="absolute right-0 z-20 mt-2 w-60 rounded-xl border bg-card p-1.5 shadow-lg">
                    <div className="border-b px-3 py-2.5">
                      <p className="text-sm font-semibold text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                      <span className="mt-1.5 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                        {user.roleName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false)
                        setProfileModalOpen(true)
                      }}
                      className="mt-1 flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary"
                    >
                      <UserCog className="size-4 text-muted-foreground" />
                      Account & Password
                    </button>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
                    >
                      <LogOut className="size-4" />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="hidden items-center gap-1.5 rounded-md border bg-background px-3 py-2 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10 sm:inline-flex"
            >
              <LogOut className="size-4" />
              <span className="hidden xl:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <ProfileModal
        open={profileModalOpen}
        user={user}
        onClose={() => setProfileModalOpen(false)}
        onUpdated={() => router.refresh()}
      />
    </div>
  )
}
