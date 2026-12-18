import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, posix, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { XMLParser } from 'fast-xml-parser'
import { strFromU8, unzipSync } from 'fflate'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const workbookPath = join(projectRoot, 'content', 'PRINT.xlsx')
const generatedPath = join(projectRoot, 'lib', 'print-catalog.generated.ts')
const requiredColumns = ['PRINT ID', 'COLOR', 'GARMENT', 'CATEGORY']
if (!existsSync(workbookPath)) {
  if (!existsSync(generatedPath)) {
    throw new Error(`Missing print workbook "${workbookPath}" and generated catalog "${generatedPath}"`)
  }
  console.warn(`Print workbook not found at "${workbookPath}"; using the existing generated catalog.`)
  process.exit(0)
}

const archive = unzipSync(new Uint8Array(readFileSync(workbookPath)))
const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  parseAttributeValue: false,
  parseTagValue: false,
  trimValues: false,
})

function parseXml(path) {
  const contents = archive[path]
  if (!contents) {
    throw new Error(`Missing workbook entry "${path}" in ${workbookPath}`)
  }
  return xmlParser.parse(strFromU8(contents))
}

function asArray(value) {
  return value === undefined ? [] : Array.isArray(value) ? value : [value]
}

function getText(value) {
  if (typeof value === 'string') {
    return value
  }
  if (!value || typeof value !== 'object') {
    return ''
  }
  if (typeof value['#text'] === 'string') {
    return value['#text']
  }
  if (value.t !== undefined) {
    return getText(value.t)
  }
  if (value.r !== undefined) {
    return asArray(value.r).map((run) => getText(run.t)).join('')
  }
  return ''
}

function getColumnNumber(reference) {
  const letters = reference.replace(/[0-9]/g, '')
  return [...letters].reduce((number, letter) => number * 26 + letter.charCodeAt(0) - 64, 0)
}

const workbookXml = parseXml('xl/workbook.xml')
const sheet = asArray(workbookXml.workbook?.sheets?.sheet)[0]
if (!sheet) {
  throw new Error(`No worksheets found in ${workbookPath}`)
}

const relationships = parseXml('xl/_rels/workbook.xml.rels')
const relationship = asArray(relationships.Relationships?.Relationship).find(
  (item) => item['@_Id'] === sheet['@_r:id'],
)
if (!relationship?.['@_Target']) {
  throw new Error(`Could not resolve the first worksheet in ${workbookPath}`)
}

const worksheetPath = relationship['@_Target'].startsWith('/')
  ? relationship['@_Target'].slice(1)
  : posix.normalize(posix.join('xl', relationship['@_Target']))
const worksheet = parseXml(worksheetPath).worksheet
const rows = asArray(worksheet?.sheetData?.row)
const sharedStrings = archive['xl/sharedStrings.xml']
  ? asArray(parseXml('xl/sharedStrings.xml').sst?.si).map((item) => getText(item.t ?? item))
  : []

const columnByName = new Map()
for (const cell of asArray(rows[0]?.c)) {
  columnByName.set(getCellValue(cell).toUpperCase(), getColumnNumber(cell['@_r']))
}

const missingColumns = requiredColumns.filter((column) => !columnByName.has(column))
if (missingColumns.length > 0) {
  throw new Error(`Missing required Excel columns: ${missingColumns.join(', ')}`)
}

function getCellValue(cell) {
  if (!cell) {
    return ''
  }
  if (cell['@_t'] === 's') {
    const sharedString = sharedStrings[Number(cell.v)]
    if (sharedString === undefined) {
      throw new Error(`Invalid shared string index "${cell.v}" in ${workbookPath}`)
    }
    return sharedString.trim()
  }
  if (cell['@_t'] === 'inlineStr') {
    return getText(cell.is?.t ?? cell.is).trim()
  }
  return getText(cell.v).trim()
}

const printDesigns = []
const seenPrintIds = new Set()

for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
  const row = rows[rowIndex]
  const rowNumber = Number(row['@_r'])
  const cells = new Map(
    asArray(row.c).map((cell) => [getColumnNumber(cell['@_r']), getCellValue(cell)]),
  )
  const [printId, color, garment, category] = requiredColumns.map((column) =>
    cells.get(columnByName.get(column)) ?? '',
  )

  if (![printId, color, garment, category].some(Boolean)) {
    continue
  }

  if ([printId, color, garment, category].some((value) => !value)) {
    throw new Error(`Incomplete print data in Excel row ${rowNumber}`)
  }

  if (seenPrintIds.has(printId)) {
    throw new Error(`Duplicate Print ID "${printId}" in Excel row ${rowNumber}`)
  }
  seenPrintIds.add(printId)

  const image = `/images/${printId}.webp`
  const imagePath = join(projectRoot, 'public', image.slice(1))
  if (!existsSync(imagePath)) {
    console.warn(`Missing image for Print ID "${printId}": ${imagePath}`)
  }

  printDesigns.push({
    printId,
    color,
    garment,
    category,
    image,
    alt: `Print ${printId} in ${color}`,
  })
}

if (printDesigns.length === 0) {
  throw new Error(`No print records found in ${workbookPath}`)
}

const generatedSource = `import type { PrintDesign } from './print-data'\n\nexport const printDesigns: PrintDesign[] = ${JSON.stringify(printDesigns, null, 2)}\n`
writeFileSync(generatedPath, generatedSource, 'utf8')
console.info(`Generated print data for ${printDesigns.length} records.`)
}
