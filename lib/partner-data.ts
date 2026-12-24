import sql from 'mssql'

export type PartnerCard = {
  key: string
  name: string
  logoSrc?: string
  logoMatte: boolean
  websiteUrl?: string
}

type CustomerRow = {
  code: string
  name: string | null
}

type LogoMapping = Omit<PartnerCard, 'name'>

function parseServer(rawServer: string): {
  server: string
  port?: number
  instanceName?: string
} {
  const commaIndex = rawServer.indexOf(',')
  if (commaIndex !== -1) {
    const server = rawServer.slice(0, commaIndex).trim()
    const portValue = Number(rawServer.slice(commaIndex + 1).trim())
    if (Number.isInteger(portValue) && portValue > 0 && portValue <= 65535) {
      return { server, port: portValue }
    }
  }

  const backslashIndex = rawServer.indexOf('\\')
  if (backslashIndex !== -1) {
    const server = rawServer.slice(0, backslashIndex).trim()
    const instanceName = rawServer.slice(backslashIndex + 1).trim()
    if (instanceName) {
      return { server, instanceName }
    }
  }

  return { server: rawServer }
}

const logoByCustomerCode: Record<string, LogoMapping> = {
  UBCF: {
    key: 'burlington',
    logoSrc: '/images/burlington.jpg',
    logoMatte: false,
    websiteUrl: 'https://www.burlington.com/',
  },
  UBEALLS: {
    key: 'bealls',
    logoSrc: '/images/bealls.png',
    logoMatte: true,
    websiteUrl: 'https://www.beallsinc.com/',
  },
  UBEALLSOAG: {
    key: 'bealls-outlets',
    logoSrc: '/images/bealls-outlet.png',
    logoMatte: false,
    websiteUrl: 'https://www.beallsinc.com/',
  },
  UBELKCO: {
    key: 'belk',
    logoSrc: '/images/belk.jpg',
    logoMatte: false,
    websiteUrl: 'https://www.belk.com/',
  },
  UBELKKR: {
    key: 'belk',
    logoSrc: '/images/belk.jpg',
    logoMatte: false,
    websiteUrl: 'https://www.belk.com/',
  },
  UBELKVE: {
    key: 'belk',
    logoSrc: '/images/belk.jpg',
    logoMatte: false,
    websiteUrl: 'https://www.belk.com/',
  },
  UBOSCOVS: {
    key: 'boscovs',
    logoSrc: '/images/boscov.jfif',
    logoMatte: false,
    websiteUrl: 'https://www.boscovs.com/',
  },
  UCATONET: {
    key: 'cato',
    logoSrc: '/images/cato.png',
    logoMatte: false,
    websiteUrl: 'https://www.catofashions.com/',
  },
  UDDS: {
    key: 'ross-stores',
    logoSrc: '/images/ross-stores.webp',
    logoMatte: false,
    websiteUrl: 'https://www.rossstores.com/',
  },
  UHUCKFINN: {
    key: 'huck-finn',
    logoSrc: '/images/hoch-finn.webp',
    logoMatte: false,
    websiteUrl: 'https://huckandfinnapparel.com/',
  },
  UMACYS: {
    key: 'macys-backstage',
    logoSrc: "/images/macy's-backstage.png",
    logoMatte: false,
    websiteUrl: 'https://www.macysbackstage.com/',
  },
}

const fallbackNameByKey: Record<string, string> = {
  burlington: 'Burlington',
  bealls: 'Bealls',
  'bealls-outlets': 'Bealls Outlets',
  belk: 'Belk',
  boscovs: "Boscov's",
  cato: 'Cato',
  'ross-stores': 'Ross Stores',
  'huck-finn': 'Huck & Finn',
  'macys-backstage': "Macy's Backstage",
}

function getFallbackPartnerCards(): PartnerCard[] {
  const partners: PartnerCard[] = []
  const seen = new Set<string>()

  for (const mapping of Object.values(logoByCustomerCode)) {
    if (seen.has(mapping.key)) continue
    seen.add(mapping.key)
    partners.push({
      ...mapping,
      name: fallbackNameByKey[mapping.key] ?? mapping.key,
    })
  }

  return partners
}

const DB_RETRY_COOLDOWN_MS = 60_000
let poolPromise: Promise<sql.ConnectionPool> | undefined
let lastFailureAt: number | undefined

function requiredSetting(name: string) {
  const value = process.env[name]
  if (!value?.trim()) {
    throw new Error(`Missing required SQL Server setting: ${name}`)
  }
  return value.trim()
}

function getPool() {
  if (!poolPromise) {
    if (/^(yes|true|1)$/i.test(process.env.DB_TRUSTED_CONNECTION || '')) {
      throw new Error('DB_TRUSTED_CONNECTION must be disabled for SQL authentication.')
    }

    const password = process.env.DB_PASSWORD
    if (!password) {
      throw new Error('Missing required SQL Server setting: DB_PASSWORD')
    }

    const { server, port, instanceName } = parseServer(requiredSetting('DB_SERVER'))
    const encrypt = process.env.DB_ENCRYPT
      ? !/^(false|no|0)$/i.test(process.env.DB_ENCRYPT.trim())
      : false
    const trustServerCertificate = process.env.DB_TRUST_SERVER_CERTIFICATE
      ? /^(true|yes|1)$/i.test(process.env.DB_TRUST_SERVER_CERTIFICATE.trim())
      : false

    const config: sql.config = {
      server,
      ...(port !== undefined ? { port } : {}),
      database: requiredSetting('DB_DATABASE'),
      user: requiredSetting('DB_USERNAME'),
      password,
      connectionTimeout: 5000,
      requestTimeout: 10000,
      options: {
        encrypt,
        trustServerCertificate,
        ...(instanceName ? { instanceName } : {}),
      },
      pool: {
        max: 5,
        min: 0,
        idleTimeoutMillis: 30000,
      },
    }

    const pool = new sql.ConnectionPool(config)

    poolPromise = pool.connect().catch((error: unknown) => {
      poolPromise = undefined
      throw error
    })
  }

  return poolPromise
}

export async function getPartnerCards(): Promise<PartnerCard[]> {
  if (lastFailureAt && Date.now() - lastFailureAt < DB_RETRY_COOLDOWN_MS) {
    return getFallbackPartnerCards()
  }

  try {
    const pool = await getPool()
    const result = await pool.request().query<CustomerRow>(`
      SELECT code, name
      FROM customer
      WHERE code IN (
        SELECT DISTINCT customer
        FROM v_open_order_sale_temp
      )
      ORDER BY code;
    `)

    lastFailureAt = undefined

    const partners: PartnerCard[] = []
    const seen = new Set<string>()
    const unmappedCodes: string[] = []

    for (const customer of result.recordset) {
      const code = customer.code.trim().toUpperCase()
      const mapping = logoByCustomerCode[code]

      if (!mapping) {
        unmappedCodes.push(code)
        continue
      }

      if (seen.has(mapping.key)) continue

      const name = customer.name?.trim()
      if (!name) {
        throw new Error(`SQL customer ${code} has no partner name.`)
      }

      seen.add(mapping.key)
      partners.push({ ...mapping, name })
    }

    if (unmappedCodes.length > 0) {
      console.warn(
        `Omitting active partner customer codes without a matched logo: ${unmappedCodes.join(', ')}`,
      )
    }

    return partners.length > 0 ? partners : getFallbackPartnerCards()
  } catch (error) {
    lastFailureAt = Date.now()
    const message = error instanceof Error ? error.message : String(error)
    console.warn(`Falling back to static partner cards because SQL Server is unavailable: ${message}`)
    return getFallbackPartnerCards()
  }
}
