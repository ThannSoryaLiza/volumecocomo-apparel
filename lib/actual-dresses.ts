import sql from 'mssql'
import fs from 'node:fs'
import path from 'node:path'
import suppliedShirtRows from '@/lib/shirts-catalog.generated.json'

export type ActualDress = {
  cutno: string
  style: string
  color: string
  printno: string | null
  category: string
  RegisterNo: string | null
  local_image: string | null
  local_images: Array<{ label: 'Front View' | 'Back View' | 'Right Side View' | 'Left Side View'; src: string }>
  data_source?: 'DevDB' | 'Local fallback'
}

type ActualDressQueryRow = {
  cutno: string | number
  customer: string
  buyer: string | null
  contractor: string | null
  style: string
  color: string
  printno: string | null
  total_balance: number
  total_balance_amt: number
  img: string
  category: string
  RegisterNo: string | null
}

const query = `
SELECT
  a.cutno, a.customer, a.buyer, a.contractor, a.style, a.color,
  CASE WHEN LEN(RTRIM(dbo.f_fabricprint(a.style))) = 4
    THEN RTRIM(dbo.f_fabricprint(a.style)) END AS printno,
  SUM(a.total_balance) AS total_balance,
  SUM(a.total_balance_amt) AS total_balance_amt,
  '\\\\filedisk\\egs\\ACTUALP\\' + RTRIM(a.style) + '_' + RTRIM(a.color) + '.jpg' AS img,
  'PANTS' AS category,
  p.RegisterNo
FROM v_actual_garment a WITH (NOLOCK)
LEFT JOIN order_dashboard_temp2 d ON d.cutno = a.cutno
LEFT JOIN v_print_pattern_register_no p
  ON p.style = CASE WHEN LEN(RTRIM(dbo.f_fabricprint(a.style))) = 4
    THEN RTRIM(dbo.f_fabricprint(a.style)) END
WHERE LOWER(d.garment_category) LIKE '%pants%'
  AND a.customer NOT IN ('UCATONET', 'UBELKKR', 'UBEALLSOAG')
GROUP BY a.cutno, a.customer, a.buyer, a.contractor, a.style, a.color,
  d.garment_category, p.RegisterNo
`

let poolPromise: Promise<sql.ConnectionPool> | undefined

const suppliedDressRows: Omit<ActualDress, 'local_image' | 'local_images' | 'data_source'>[] = [
  { cutno: '3DY103L95469A', style: '3DY103L95469A', color: '', printno: '103L', category: 'DRESS', RegisterNo: null },
  { cutno: '3WBT1B1795219I', style: '3WBT1B1795219I', color: '', printno: '1B17', category: 'DRESS', RegisterNo: null },
  { cutno: '106032', style: '6AJC149M93462Q', color: 'BPNK-BLTHCRM', printno: '149M', category: 'DRESS', RegisterNo: '17-7973-8000000' },
  { cutno: '106034', style: '9AJC149M93462Q', color: 'BPNK-BLTHCRM', printno: '149M', category: 'DRESS', RegisterNo: '17-7973-8000000' },
  { cutno: '106415', style: '3AJC813J93421H', color: 'NAVY-LILTE', printno: '813J', category: 'DRESS', RegisterNo: '00-0000-1497546' },
  { cutno: '106416', style: '3AJC12X893421H', color: 'CREAM-FUSRUS', printno: '12X8', category: 'DRESS', RegisterNo: '00-0000-1497682' },
  { cutno: '106421', style: '9AJC813J93421H', color: 'NAVY-LILTE', printno: '813J', category: 'DRESS', RegisterNo: '00-0000-1497546' },
  { cutno: '106422', style: '9AJC12X893421H', color: 'CREAM-FUSRUS', printno: '12X8', category: 'DRESS', RegisterNo: '00-0000-1497682' },
  { cutno: '106427', style: '6AJC813J93421H', color: 'NAVY-LILTE', printno: '813J', category: 'DRESS', RegisterNo: '00-0000-1497546' },
  { cutno: '108533', style: '3DY35E693420H', color: 'WHITE-BLACK', printno: '35E6', category: 'DRESS', RegisterNo: '00-0000-1528694' },
  { cutno: '108796', style: '9AJC11Y293421H', color: 'BLACK-SVILLA', printno: '11Y2', category: 'DRESS', RegisterNo: '00-0000-1559026' },
]

function loadSuppliedPants(): Omit<ActualDress, 'local_image' | 'local_images' | 'data_source'>[] {
  const filePath = path.join(process.cwd(), 'pants.txt')
  const rows: Omit<ActualDress, 'local_image' | 'local_images' | 'data_source'>[] = []
  if (fs.existsSync(filePath)) {
    const [header, ...lines] = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).filter(Boolean)
    const columns = header.split('\t')
    for (const line of lines) {
      const values = line.split('\t')
      const row = Object.fromEntries(columns.map((column, index) => [column, values[index]?.trim() ?? '']))
      if (row.category?.toUpperCase() !== 'PANTS') continue
      rows.push({
        cutno: row.cutno,
        style: row.style,
        color: row.color,
        printno: row.printno && row.printno.toUpperCase() !== 'NULL' ? row.printno : null,
        category: 'PANTS',
        RegisterNo: row.RegisterNo && row.RegisterNo.toUpperCase() !== 'NULL' ? row.RegisterNo : null,
      })
    }
  }

  for (const [cutno, style] of [
    ['106387', '106387'],
    ['3DY8A3294793L', '3DY8A3294793L'],
    ['3WBA95326', '3WBA95326'],
    ['6WBA94825U', '6WBA94825U'],
  ]) {
    if (!rows.some((row) => row.cutno === cutno)) {
      rows.push({ cutno, style, color: '', printno: null, category: 'PANTS', RegisterNo: null })
    }
  }
  return rows
}

function getPool() {
  if (!poolPromise) {
    const serverValue = process.env.DB_SERVER?.trim()
    const database = process.env.DB_DATABASE?.trim()
    const user = process.env.DB_USERNAME?.trim()
    const password = process.env.DB_PASSWORD
    if (!serverValue || !database || !user || !password) {
      throw new Error('SQL Server settings are incomplete (DB_SERVER, DB_DATABASE, DB_USERNAME, DB_PASSWORD).')
    }
    const slash = serverValue.indexOf('\\')
    const comma = serverValue.indexOf(',')
    const server = serverValue.split(/[\\,]/, 1)[0]
    const port = comma >= 0 ? Number(serverValue.slice(comma + 1)) : undefined
    const instanceName = slash >= 0 ? serverValue.slice(slash + 1) : undefined
    const config: sql.config = {
      server,
      ...(port && Number.isInteger(port) ? { port } : {}),
      database, user, password,
      connectionTimeout: 10000,
      requestTimeout: 120000,
      options: {
        encrypt: /^(true|yes|1)$/i.test(process.env.DB_ENCRYPT ?? ''),
        trustServerCertificate: /^(true|yes|1)$/i.test(process.env.DB_TRUST_SERVER_CERTIFICATE ?? ''),
        ...(instanceName ? { instanceName } : {}),
      },
    }
    poolPromise = new sql.ConnectionPool(config).connect().catch((error) => {
      poolPromise = undefined
      throw error
    })
  }
  return poolPromise
}

function imagesFor(row: Pick<ActualDress, 'cutno' | 'style' | 'color'>, files: Set<string>) {
  const cut = row.cutno.trim()
  const labels = ['Front View', 'Back View', 'Right Side View', 'Left Side View'] as const
  const style = row.style.trim()
  const color = row.color.trim()
  const numbered = labels.flatMap((label, index) => {
    const viewNumber = index + 1
    const candidates = [
      ...['webp', 'jpg', 'jpeg'].map((extension) => `${cut}-${viewNumber}.${extension}`),
      ...['webp', 'jpg', 'jpeg'].flatMap((extension) => [
        `${style}_${color}_${String(viewNumber).padStart(2, '0')}.${extension}`,
        `${style}_${color}_${String(viewNumber).padStart(3, '0')}.${extension}`,
        `${cut}_${style}_${color}_${String(viewNumber).padStart(2, '0')}.${extension}`,
        `${cut}_${style}_${color}_${String(viewNumber).padStart(3, '0')}.${extension}`,
        `${cut}_${style}_${String(viewNumber).padStart(2, '0')}.${extension}`,
        `${cut}_${style}_${String(viewNumber).padStart(3, '0')}.${extension}`,
        `${style}_${String(viewNumber).padStart(2, '0')}.${extension}`,
      ]),
    ]
    const found = candidates.find((file) => files.has(file.toLowerCase()))
    return found ? [{ label, src: `/products/${encodeURIComponent(found)}` }] : []
  })
  if (numbered.length) return numbered

  const candidates = [
    `${cut}.webp`, `${cut}.jpg`,
    `${style}_${color}.jpg`, `${style}_${color}.webp`,
  ]
  const found = candidates.find((file) => files.has(file.toLowerCase()))
  return found ? [{ label: 'Front View' as const, src: `/products/${encodeURIComponent(found)}` }] : []
}

export async function getActualGarments() {
  const directory = path.join(process.cwd(), 'public', 'products')
  const files = new Set(fs.existsSync(directory) ? fs.readdirSync(directory).map((file) => file.toLowerCase()) : [])
  const withLocalImages = (row: Omit<ActualDress, 'local_image' | 'local_images' | 'data_source'>) => {
    const local_images = imagesFor(row, files)
    return { ...row, local_images, local_image: local_images[0]?.src ?? null }
  }
  const useLocalRows = () => suppliedDressRows.map((row) => ({
    ...withLocalImages(row),
    data_source: 'Local fallback' as const,
  }))
  const suppliedShirts = suppliedShirtRows
    .map((row) => ({ ...row, cutno: String(row.cutno).trim() }))
    .filter((row) => imagesFor(row, files).length > 0)
    .map((row) => ({
      ...withLocalImages(row),
      data_source: 'Local fallback' as const,
    }))
  const suppliedPants = loadSuppliedPants()
    .filter((row) => imagesFor(row, files).length > 0)
    .map((row) => ({
      ...withLocalImages(row),
      data_source: 'Local fallback' as const,
    }))
  const suppliedPantCutnos = new Set(suppliedPants.map((row) => row.cutno))
  const server = process.env.DB_SERVER?.trim() ?? ''
  const privateServer = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(server)
  if (process.env.VERCEL === '1' && privateServer) return useLocalRows()

  try {
    const pool = await getPool()
    const result = await pool.request().query<ActualDressQueryRow>(query)
    const dbRows = result.recordset.map((row) => ({
      ...withLocalImages({ cutno: String(row.cutno).trim(), style: row.style, color: row.color, printno: row.printno, category: row.category, RegisterNo: row.RegisterNo }),
      data_source: 'DevDB' as const,
    }))
    const dbCutnos = new Set(dbRows.map((row) => row.cutno))
    return [
      ...dbRows,
      ...suppliedPants.filter((row) => !dbCutnos.has(row.cutno)),
      ...suppliedShirts.filter((row) => !dbCutnos.has(row.cutno) && !suppliedPantCutnos.has(row.cutno)),
    ]
  } catch (error) {
    console.warn('DevDB unavailable; using the garment rows supplied for the local catalog.', error)
    return [...useLocalRows(), ...suppliedPants, ...suppliedShirts.filter((row) => !suppliedPantCutnos.has(row.cutno))]
  }
}

export async function getActualDresses() {
  const garments = await getActualGarments()
  return garments.filter((row) => row.category.trim().toUpperCase() === 'DRESS')
}
