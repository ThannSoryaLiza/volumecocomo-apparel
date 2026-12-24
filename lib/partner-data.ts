import sql from 'mssql/msnodesqlv8'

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

function odbcValue(value: string) {
  return `{${value.replace(/}/g, '}}')}}`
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

let poolPromise: Promise<sql.ConnectionPool> | undefined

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

    const config: ConstructorParameters<typeof sql.ConnectionPool>[0] = {
      server: requiredSetting('DB_SERVER'),
      database: requiredSetting('DB_DATABASE'),
      user: requiredSetting('DB_USERNAME'),
      password,
      connectionTimeout: 15000,
      requestTimeout: 15000,
      options: { trustedConnection: false },
      pool: {
        max: 5,
        min: 0,
        idleTimeoutMillis: 30000,
      },
    }

    const connectionParts = [
      `Driver=${odbcValue(requiredSetting('DB_DRIVER'))}`,
      `Server=${odbcValue(requiredSetting('DB_SERVER'))}`,
      `Database=${odbcValue(requiredSetting('DB_DATABASE'))}`,
      `UID=${odbcValue(requiredSetting('DB_USERNAME'))}`,
      `PWD=${odbcValue(password)}`,
      'Trusted_Connection=No',
    ]

    if (process.env.DB_ENCRYPT) {
      connectionParts.push(
        `Encrypt=${process.env.DB_ENCRYPT.toLowerCase() === 'false' ? 'No' : 'Yes'}`,
      )
    }

    if (process.env.DB_TRUST_SERVER_CERTIFICATE) {
      connectionParts.push(
        `TrustServerCertificate=${process.env.DB_TRUST_SERVER_CERTIFICATE.toLowerCase() === 'true' ? 'Yes' : 'No'}`,
      )
    }

    Object.assign(config, { connectionString: connectionParts.join(';') })

    const pool = new sql.ConnectionPool(config)

    poolPromise = pool.connect().catch((error: unknown) => {
      poolPromise = undefined
      throw error
    })
  }

  return poolPromise
}

export async function getPartnerCards(): Promise<PartnerCard[]> {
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

  return partners
}
