import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { categories, company } from './site-data'
import { buildFullPermissions, type PermissionsMap } from './permissions'
import { hashPassword } from './password'

const DATA_DIR = path.join(process.cwd(), 'data')
const DB_PATH = path.join(DATA_DIR, 'volumecocomo.db')

let dbInstance: DatabaseSync | null = null

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }

  const db = new DatabaseSync(DB_PATH)
  db.exec('PRAGMA journal_mode = WAL;')
  db.exec('PRAGMA foreign_keys = ON;')

  initSchema(db)
  seedInitialData(db)

  dbInstance = db
  return db
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS roles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL,
      permissions TEXT NOT NULL,
      is_system INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role_id INTEGER NOT NULL REFERENCES roles(id),
      avatar_url TEXT NOT NULL DEFAULT '/placeholder-user.jpg',
      phone TEXT NOT NULL DEFAULT '',
      department TEXT NOT NULL DEFAULT '',
      is_active INTEGER NOT NULL DEFAULT 1,
      last_login_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      user_name TEXT NOT NULL,
      user_role TEXT NOT NULL,
      action TEXT NOT NULL,
      module TEXT NOT NULL,
      entity_id TEXT,
      summary TEXT NOT NULL,
      ip_address TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS website_pages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      meta_description TEXT NOT NULL,
      hero_eyebrow TEXT NOT NULL DEFAULT '',
      hero_title TEXT NOT NULL DEFAULT '',
      hero_description TEXT NOT NULL DEFAULT '',
      hero_image TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Published',
      updated_by TEXT NOT NULL DEFAULT 'System',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media_assets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      url TEXT UNIQUE NOT NULL,
      folder TEXT NOT NULL DEFAULT 'general',
      alt_text TEXT NOT NULL DEFAULT '',
      mime_type TEXT NOT NULL DEFAULT 'image/png',
      size_bytes INTEGER NOT NULL DEFAULT 0,
      uploaded_by TEXT NOT NULL DEFAULT 'System',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      size_group TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      images TEXT NOT NULL DEFAULT '[]',
      moq TEXT NOT NULL DEFAULT '',
      lead_time TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_sections (
      key TEXT PRIMARY KEY,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      updated_by TEXT NOT NULL DEFAULT 'System'
    );

    CREATE TABLE IF NOT EXISTS shipping_routes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      origin TEXT NOT NULL DEFAULT 'Phnom Penh / Sihanoukville, Cambodia',
      destination TEXT NOT NULL,
      sea_transit TEXT NOT NULL,
      air_transit TEXT NOT NULL,
      incoterms TEXT NOT NULL DEFAULT 'FOB / CIF',
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS carrier_configs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      carrier_code TEXT UNIQUE NOT NULL,
      carrier_name TEXT NOT NULL,
      api_endpoint TEXT NOT NULL DEFAULT '',
      api_key TEXT NOT NULL DEFAULT '',
      api_secret TEXT NOT NULL DEFAULT '',
      auto_sync INTEGER NOT NULL DEFAULT 0,
      is_enabled INTEGER NOT NULL DEFAULT 0,
      last_sync_at TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS shipments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tracking_number TEXT UNIQUE NOT NULL,
      reference_type TEXT NOT NULL DEFAULT 'Container',
      carrier_code TEXT NOT NULL,
      carrier_name TEXT NOT NULL,
      origin TEXT NOT NULL DEFAULT '',
      destination TEXT NOT NULL DEFAULT '',
      vessel_name TEXT NOT NULL DEFAULT '',
      voyage_number TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Pending Sync',
      eta TEXT NOT NULL DEFAULT '',
      last_location TEXT NOT NULL DEFAULT '',
      last_event_at TEXT NOT NULL DEFAULT '',
      last_synced_at TEXT,
      raw_source TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS shipment_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shipment_id INTEGER NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
      event_time TEXT NOT NULL,
      location TEXT NOT NULL,
      status_description TEXT NOT NULL,
      vessel_voyage TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT NOT NULL,
      email TEXT NOT NULL,
      country TEXT NOT NULL DEFAULT '',
      categories TEXT NOT NULL DEFAULT '[]',
      size_groups TEXT NOT NULL DEFAULT '[]',
      quantity TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS business_partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      partner_type TEXT NOT NULL DEFAULT 'Retailer / Brand',
      status TEXT NOT NULL DEFAULT 'Active',
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS page_visits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path TEXT NOT NULL,
      referrer TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      visit_date TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `)
}

function seedInitialData(db: DatabaseSync) {
  const now = new Date().toISOString()

  // 1. Seed Roles
  const roleCount = (db.prepare('SELECT COUNT(*) as c FROM roles').get() as { c: number }).c
  if (roleCount === 0) {
    const contentManagerPerms: PermissionsMap = {
      dashboard: ['view'],
      pages: ['view', 'create', 'edit', 'publish'],
      media: ['view', 'create', 'edit', 'delete'],
      products: ['view', 'create', 'edit', 'publish'],
      factory_profile: ['view', 'edit'],
      partnerships: ['view', 'edit'],
      showroom: ['view', 'edit'],
    }
    const logisticsPerms: PermissionsMap = {
      dashboard: ['view'],
      logistics: ['view', 'create', 'edit', 'delete'],
      reports: ['view'],
    }
    const supportPerms: PermissionsMap = {
      dashboard: ['view'],
      inquiries: ['view', 'edit'],
      business_partners: ['view', 'create', 'edit'],
      contact_messages: ['view', 'edit'],
    }

    const insertRole = db.prepare(
      'INSERT INTO roles (name, description, permissions, is_system, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
    )
    insertRole.run('Super Admin', 'Full unrestricted access to all admin modules, settings, and user management.', JSON.stringify(buildFullPermissions()), 1, now, now)
    insertRole.run('Content Manager', 'Manages website pages, media library, products, factory profile, showroom, and partnerships.', JSON.stringify(contentManagerPerms), 1, now, now)
    insertRole.run('Logistics Coordinator', 'Manages Cambodia export routes, carrier APIs, and container shipment tracking.', JSON.stringify(logisticsPerms), 1, now, now)
    insertRole.run('Customer Support', 'Manages customer inquiries, business partners, and contact messages.', JSON.stringify(supportPerms), 1, now, now)
  }

  // 2. Seed Super Admin User
  const userCount = (db.prepare('SELECT COUNT(*) as c FROM users').get() as { c: number }).c
  if (userCount === 0) {
    const superRole = db.prepare("SELECT id FROM roles WHERE name = 'Super Admin'").get() as { id: number }
    const defaultPassword = process.env.ADMIN_INITIAL_PASSWORD || 'Admin@2026!'
    db.prepare(
      'INSERT INTO users (name, email, password_hash, role_id, avatar_url, phone, department, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    ).run(
      'Sorya Lyza',
      'admin@volumecocomo.com',
      hashPassword(defaultPassword),
      superRole.id,
      '/placeholder-user.jpg',
      company.phone,
      'Executive Management',
      1,
      now,
      now,
    )
  }

  // 3. Seed Website Pages from existing public routes
  const pageCount = (db.prepare('SELECT COUNT(*) as c FROM website_pages').get() as { c: number }).c
  if (pageCount === 0) {
    const publicPages = [
      {
        slug: '/',
        title: 'Home',
        meta_description: 'VolumenCocomo Apparel Inc. is a Cambodian garment factory producing women’s tops, dresses, shirts and skirts in Missy, Petite and Plus sizes.',
        hero_eyebrow: 'Phnom Penh Special Economic Zone · Cambodia',
        hero_title: 'Women’s garment manufacturing, engineered for fit.',
        hero_description: 'Producing tops, dresses, shirts, and skirts in Missy, Petite, and Plus sizes for international brands and retailers.',
        hero_image: '/images/hero-factory.webp',
        content: 'Primary public landing page featuring category showcase, size-group engineering, factory capabilities, and inquiry CTA.',
      },
      {
        slug: '/factory-profile',
        title: 'Factory Profile',
        meta_description: 'Explore our Phnom Penh SEZ garment manufacturing facility, cutting room, sewing lines, and quality inspection standards.',
        hero_eyebrow: 'Factory Profile',
        hero_title: 'Built for consistent women’s apparel production.',
        hero_description: 'Inside our bonded-zone facility in Phnom Penh Special Economic Zone, Cambodia.',
        hero_image: '/images/factory-exterior.webp',
        content: 'Factory overview, capacity metrics, machinery, and production workflow.',
      },
      {
        slug: '/design-profile',
        title: 'Design Profile',
        meta_description: 'In-house pattern making, CAD grading across Missy, Petite, and Plus blocks, and rapid proto-to-PP sampling.',
        hero_eyebrow: 'Design Profile',
        hero_title: 'From tech pack or sketch to production-ready fit.',
        hero_description: 'Dedicated pattern makers and live fit models for Missy, Petite, and Plus size groups.',
        hero_image: '/images/design-studio.png',
        content: 'Pattern engineering, sampling room capabilities, and fabric sourcing.',
      },
      {
        slug: '/products',
        title: 'Products',
        meta_description: 'Women’s tops, dresses, shirts, and skirts manufactured in Cambodia across Missy, Petite, and Plus size ranges.',
        hero_eyebrow: 'Products & Collections',
        hero_title: 'Four core categories, three complete size blocks.',
        hero_description: 'Woven and knit women’s wear produced with strict inline quality control.',
        hero_image: '/images/cat-dresses.png',
        content: 'Product category index linking to Tops, Dresses, Shirts, and Skirts.',
      },
      {
        slug: '/showroom',
        title: 'Showroom & Partners',
        meta_description: 'Visit our Phnom Penh showroom and learn how we collaborate with international retail and brand partners.',
        hero_eyebrow: 'Showroom & Partners',
        hero_title: 'A collaborative space for buyers and merchandisers.',
        hero_description: 'Review fabric libraries, seasonal silhouettes, and fit blocks in person or remotely.',
        hero_image: '/images/showroom.png',
        content: 'Showroom appointment details and partner collaboration model.',
      },
      {
        slug: '/capabilities',
        title: 'Capabilities',
        meta_description: 'End-to-end garment manufacturing capabilities from CAD cutting and sewing to finishing and packing.',
        hero_eyebrow: 'Capabilities',
        hero_title: 'Precision cutting, specialized sewing, and AQL inspection.',
        hero_description: 'Standardized production lines tailored for woven blouses, dresses, shirts, and skirts.',
        hero_image: '/images/sewing-closeup.webp',
        content: 'Production lines, cutting room, quality assurance, and packing standards.',
      },
      {
        slug: '/compliance',
        title: 'Compliance',
        meta_description: 'Ethical manufacturing, worker welfare, safety standards, and export compliance in Cambodia.',
        hero_eyebrow: 'Compliance',
        hero_title: 'Responsible manufacturing, audited and transparent.',
        hero_description: 'Committed to safe working conditions, fair wages, and international buyer compliance.',
        hero_image: '/images/quality-inspection.png',
        content: 'Social compliance, factory safety, and environmental practices.',
      },
      {
        slug: '/logistics',
        title: 'Logistics',
        meta_description: 'Export logistics from Cambodia: FOB and CIF shipping via Sihanoukville and Phnom Penh ports, air freight, and customs.',
        hero_eyebrow: 'Logistics',
        hero_title: 'From our loading dock to your distribution center, on time.',
        hero_description: 'FCL, LCL, air freight, and in-house export documentation from Cambodia.',
        hero_image: '/images/logistics-port.png',
        content: 'Shipping modes, port transit times, retail-ready packing, and customs documentation.',
      },
      {
        slug: '/contact',
        title: 'Contact',
        meta_description: 'Contact VolumenCocomo Apparel Inc. in Phnom Penh SEZ to request a manufacturing quote or showroom visit.',
        hero_eyebrow: 'Contact',
        hero_title: 'Start a production conversation.',
        hero_description: 'Reach our merchandising team in Phnom Penh for quotes, MOQs, and sampling timelines.',
        hero_image: '/images/partners-meeting.png',
        content: 'Company contact details and interactive quote request form.',
      },
    ]

    const insertPage = db.prepare(
      'INSERT INTO website_pages (slug, title, meta_description, hero_eyebrow, hero_title, hero_description, hero_image, content, status, updated_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    )
    for (const p of publicPages) {
      insertPage.run(p.slug, p.title, p.meta_description, p.hero_eyebrow, p.hero_title, p.hero_description, p.hero_image, p.content, 'Published', 'System', now, now)
    }
  }

  // 4. Seed Media Library from public/images
  const mediaCount = (db.prepare('SELECT COUNT(*) as c FROM media_assets').get() as { c: number }).c
  if (mediaCount === 0) {
    const imagesDir = path.join(process.cwd(), 'public', 'images')
    if (fs.existsSync(imagesDir)) {
      const files = fs.readdirSync(imagesDir).filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f))
      const insertMedia = db.prepare(
        'INSERT INTO media_assets (filename, url, folder, alt_text, mime_type, size_bytes, uploaded_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      )
      for (const file of files) {
        const fullPath = path.join(imagesDir, file)
        const stat = fs.statSync(fullPath)
        const folder = file.startsWith('cat-') || file.startsWith('detail-')
          ? 'products'
          : file.includes('logistics') || file.includes('container')
            ? 'logistics'
            : file.includes('showroom') || file.includes('partners')
              ? 'showroom'
              : 'factory'
        const ext = path.extname(file).toLowerCase()
        const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : ext === '.svg' ? 'image/svg+xml' : 'image/png'
        const alt = file.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ')
        insertMedia.run(file, `/images/${file}`, folder, alt, mime, stat.size, 'System', now)
      }
    }
  }

  // 5. Seed Products from lib/site-data.ts categories
  const productCount = (db.prepare('SELECT COUNT(*) as c FROM products').get() as { c: number }).c
  if (productCount === 0) {
    const categoryNameMap: Record<string, string> = {
      tops: 'Tops',
      dresses: 'Dresses',
      shirts: 'Shirt',
      skirts: 'Skirts',
    }
    const insertProduct = db.prepare(
      'INSERT INTO products (name, slug, category, size_group, description, images, moq, lead_time, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    )
    for (const cat of categories) {
      const mappedCat = categoryNameMap[cat.slug] || 'Tops'
      insertProduct.run(
        `${cat.name} Core Program`,
        `${cat.slug}-core-program`,
        mappedCat,
        'Missy',
        cat.summary,
        JSON.stringify([cat.image, cat.detailImage]),
        cat.moq,
        cat.leadTime,
        'Published',
        now,
        now,
      )
    }
  }

  // 6. Seed Site Sections (Factory Profile, Partnerships, Showroom, General Settings)
  const sectionCount = (db.prepare('SELECT COUNT(*) as c FROM site_sections').get() as { c: number }).c
  if (sectionCount === 0) {
    const insertSection = db.prepare('INSERT INTO site_sections (key, data, updated_at, updated_by) VALUES (?, ?, ?, ?)')
    insertSection.run(
      'factory_profile',
      JSON.stringify({
        companyName: 'VolumenCocomo Apparel Inc.',
        location: company.location,
        email: company.email,
        phone: company.phone,
        hours: company.hours,
        facilitySize: 'Phnom Penh Special Economic Zone (Bonded Zone)',
        monthlyCapacity: '25+ Export Containers Monthly',
        onTimeRate: '98% On-Time Shipment Rate',
        overview: 'Specialized women’s woven and knit garment manufacturer producing Tops, Dresses, Shirts, and Skirts across Missy, Petite, and Plus size blocks.',
        facilities: [
          'CAD Pattern & Marker Making Studio',
          'Automated Spreading & Cutting Room',
          'Specialized Tops, Dress, Shirt & Skirt Sewing Lines',
          'In-House Sampling & Live Fit Room',
          'AQL 2.5 Final Quality Inspection & Pressing',
          'Retail-Ready Packing & Bonded Export Loading Dock',
        ],
        capabilities: [
          'Missy (XS–XL / 0–16), Petite (PXS–PXL / 0P–16P), Plus Size (1X–4X / 14W–28W)',
          'FOB, FCA, CIF, and DDP export terms',
          'Form A, GSP, and REX preferential origin documentation',
          'In-house fabric & trim sourcing across Asia',
        ],
      }),
      now,
      'System',
    )

    insertSection.run(
      'partnerships',
      JSON.stringify({
        headline: 'Long-term manufacturing partnerships built on transparency.',
        description: 'We partner with international women’s wear brands, department stores, and specialty retailers seeking reliable Cambodia-based production.',
        highlights: [
          { title: 'Dedicated Merchandising', detail: 'Single point of contact from tech pack intake through PP approval and vessel departure.' },
          { title: 'Duty-Advantaged Sourcing', detail: 'Preferential tariff access to the EU, UK, Canada, Japan, and Australia.' },
          { title: 'Scalable Capacity', detail: 'Flexible MOQs starting at 250–300 pcs per color with capacity for 200,000+ pcs annual programs.' },
        ],
      }),
      now,
      'System',
    )

    insertSection.run(
      'showroom',
      JSON.stringify({
        headline: 'Phnom Penh SEZ Buyer Showroom',
        address: company.location,
        visitingHours: company.hours,
        bookingEmail: company.email,
        description: 'Our showroom displays current seasonal silhouettes across Tops, Dresses, Shirts, and Skirts, alongside our curated woven and knit fabric library and Missy, Petite, and Plus fit blocks.',
        featuredImages: ['/images/showroom.png', '/images/design-studio.png', '/images/sampling-room.webp'],
      }),
      now,
      'System',
    )

    insertSection.run(
      'general_settings',
      JSON.stringify({
        siteName: 'VolumenCocomo Apparel Inc.',
        publicUrl: '/',
        supportEmail: company.email,
        supportPhone: company.phone,
        timezone: 'Asia/Phnom_Penh (GMT+7)',
        maintenanceMode: false,
        autoSyncShipments: false,
      }),
      now,
      'System',
    )
  }

  // 7. Seed Shipping Routes (real routes from app/logistics/page.tsx)
  const routeCount = (db.prepare('SELECT COUNT(*) as c FROM shipping_routes').get() as { c: number }).c
  if (routeCount === 0) {
    const routes = [
      { destination: 'Los Angeles, USA', sea: '18 – 22 days', air: '2 – 3 days' },
      { destination: 'New York, USA', sea: '30 – 35 days', air: '3 – 4 days' },
      { destination: 'Rotterdam, Netherlands', sea: '26 – 30 days', air: '2 – 3 days' },
      { destination: 'Felixstowe, UK', sea: '28 – 32 days', air: '2 – 3 days' },
      { destination: 'Sydney, Australia', sea: '16 – 20 days', air: '2 days' },
      { destination: 'Tokyo, Japan', sea: '10 – 14 days', air: '1 – 2 days' },
    ]
    const insertRoute = db.prepare(
      'INSERT INTO shipping_routes (origin, destination, sea_transit, air_transit, incoterms, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
    for (const r of routes) {
      insertRoute.run('Sihanoukville / Phnom Penh, Cambodia', r.destination, r.sea, r.air, 'FOB / CIF', 1, now, now)
    }
  }

  // 8. Seed Carrier Configs (disabled by default until real API credentials are entered)
  const carrierCount = (db.prepare('SELECT COUNT(*) as c FROM carrier_configs').get() as { c: number }).c
  if (carrierCount === 0) {
    const carriers = [
      { code: 'maersk', name: 'Maersk Line API', endpoint: 'https://api.maersk.com/track-and-trace-private/events' },
      { code: 'msc', name: 'MSC (Mediterranean Shipping Company)', endpoint: 'https://api.msc.com/track/v1/shipments' },
      { code: 'cmacgm', name: 'CMA CGM Container Tracking', endpoint: 'https://apis.cma-cgm.net/vessel/tracking/v1/events' },
      { code: 'shipsgo', name: 'ShipsGo Multi-Carrier API', endpoint: 'https://shipsgo.com/api/v1.1/ContainerService/GetContainerInfo' },
      { code: 'custom_rest', name: 'Custom Carrier / Forwarder REST API', endpoint: '' },
    ]
    const insertCarrier = db.prepare(
      'INSERT INTO carrier_configs (carrier_code, carrier_name, api_endpoint, api_key, api_secret, auto_sync, is_enabled, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
    for (const c of carriers) {
      insertCarrier.run(c.code, c.name, c.endpoint, '', '', 0, 0, now)
    }
  }
}

export function logActivity(params: {
  userId: number | null
  userName: string
  userRole: string
  action: string
  module: string
  entityId?: string | number | null
  summary: string
  ipAddress?: string
}) {
  try {
    const db = getDb()
    db.prepare(
      'INSERT INTO activity_logs (user_id, user_name, user_role, action, module, entity_id, summary, ip_address, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    ).run(
      params.userId,
      params.userName,
      params.userRole,
      params.action,
      params.module,
      params.entityId != null ? String(params.entityId) : null,
      params.summary,
      params.ipAddress || '',
      new Date().toISOString(),
    )
  } catch {
    // Logging should never crash primary operations
  }
}
