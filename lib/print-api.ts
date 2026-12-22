import { printDesigns, type PrintDesign } from './print-data'

function isPrintDesign(value: unknown): value is PrintDesign {
  if (!value || typeof value !== 'object') {
    return false
  }
  const record = value as Record<string, unknown>
  return (
    typeof record.printId === 'string' &&
    typeof record.color === 'string' &&
    typeof record.garment === 'string' &&
    typeof record.category === 'string' &&
    typeof record.image === 'string' &&
    record.image.startsWith('/images/') &&
    typeof record.alt === 'string'
  )
}

export async function getPrintDesigns(): Promise<PrintDesign[]> {
  const apiUrl = process.env.PRINT_API_URL?.replace(/\/+$/, '')
  if (!apiUrl) {
    return printDesigns
  }

  const response = await fetch(`${apiUrl}/api/prints`, { cache: 'no-store' })
  if (!response.ok) {
    throw new Error(`Print API request failed with status ${response.status}`)
  }

  const payload: unknown = await response.json()
  if (!Array.isArray(payload) || !payload.every(isPrintDesign)) {
    throw new Error('Print API returned an invalid catalog')
  }
  return payload
}
