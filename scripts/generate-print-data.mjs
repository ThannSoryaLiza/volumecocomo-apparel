import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, posix, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { XMLParser } from 'fast-xml-parser'
import { strFromU8, unzipSync } from 'fflate'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const workbookPath = join(projectRoot, 'content', 'PRINT.xlsx')
const generatedPath = join(projectRoot, 'lib', 'print-catalog.generated.ts')
const publicPrintImagesPath = join(projectRoot, 'public', 'images')
const columnAliases = {
  'PRINT ID': ['PRINT ID', 'PRINTNO', 'PRINT NO'],
  'REGISTER NO': ['REGISTER NO', 'REGISTRATION NO', 'REGISTER NO.', 'REG. NO.', 'REGISTRATION'],
  'COLOR': ['COLOR'],
  'GARMENT': ['GARMENT', 'GARMENT TYPE', 'GARMENT TYPE DESCRIPTION'],
  'CATEGORY': ['CATEGORY'],
}
const requiredColumns = Object.keys(columnAliases)
if (!existsSync(workbookPath)) {
  if (!existsSync(generatedPath)) {
    throw new Error(`Missing print workbook "${workbookPath}" and generated catalog "${generatedPath}"`)
  }
  let generatedSource = readFileSync(generatedPath, 'utf8')
  const publicImages = readdirSync(publicPrintImagesPath).filter((file) => /\.(avif|gif|jpe?g|png|webp)$/i.test(file))
  const publicImagesByStem = new Map(
    publicImages.map((file) => [file.slice(0, file.lastIndexOf('.')).toLowerCase(), file]),
  )
  let updatedCount = 0
  generatedSource = generatedSource.replace(
    /\{\r?\n\s+"printId":\s+"([^"]+)"[\s\S]*?\r?\n\s+\}/g,
    (block, printId) => {
      const colorMatch = block.match(/"color":\s+"([^"]+)"/)
      const color = colorMatch?.[1] ?? ''
      const matchingFile =
        publicImagesByStem.get(`${printId}_${color}`.toLowerCase()) ??
        publicImagesByStem.get(printId.toLowerCase())
      if (!matchingFile) {
        const currentImageMatch = block.match(/"image":\s+"([^"]+)"/)
        if (currentImageMatch?.[1].startsWith('/images/')) {
          const currentAssetPath = join(projectRoot, 'public', decodeURIComponent(currentImageMatch[1].slice(1)))
          if (existsSync(currentAssetPath)) return block
          updatedCount += 1
          return block.replace(/("image":\s+")[^"]*(")/, '$1/placeholder.jpg$2')
        }
        return block
      }
      const imagePath = `/images/${matchingFile}`
      const currentImageMatch = block.match(/"image":\s+"([^"]+)"/)
      const currentImage = currentImageMatch?.[1] ?? ''
      if (currentImage === imagePath) {
        return block
      }
      updatedCount += 1
      return block.replace(/("image":\s+")[^"]*(")/, `$1${imagePath}$2`)
    },
  )
  if (updatedCount > 0) {
    writeFileSync(generatedPath, generatedSource, 'utf8')
  }
  console.warn(`Print workbook not found at "${workbookPath}"; matched ${updatedCount} catalog entries to local print images.`)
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

const resolvedColumns = new Map(
  requiredColumns.map((column) => {
    const alias = columnAliases[column].find((name) => columnByName.has(name))
    return [column, alias ? columnByName.get(alias) : undefined]
  }),
)

const missingColumns = requiredColumns.filter((column) => !resolvedColumns.get(column))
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
const publicImages = readdirSync(join(projectRoot, 'public', 'images')).filter((file) => /\.(avif|gif|jpe?g|png|webp)$/i.test(file))

function findLocalImage(printId) {
  const matchingFile = publicImages.find((file) => file.slice(0, file.lastIndexOf('.')).toLowerCase() === printId.toLowerCase())
  return matchingFile ? `/images/${matchingFile}` : '/placeholder.jpg'
}

function normalizeImageValue(value, printId) {
  const image = value.trim()
  if (!image) {
    return findLocalImage(printId)
  }
  if (/^data:image\//i.test(image)) {
    return image
  }
  if (/^https?:\/\//i.test(image)) {
    return image
  }
  if (image.startsWith('/')) {
    return image
  }
  if (/\.(avif|gif|jpe?g|png|webp)$/i.test(image)) {
    return `/images/${image.replace(/^.*[\\/]/, '')}`
  }
  return findLocalImage(image)
}

for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
  const row = rows[rowIndex]
  const rowNumber = Number(row['@_r'])
  const cells = new Map(
    asArray(row.c).map((cell) => [getColumnNumber(cell['@_r']), getCellValue(cell)]),
  )
  const [printId, registerNo, color, garment, category] = requiredColumns.map((column) =>
    cells.get(resolvedColumns.get(column)) ?? '',
  )

  if (![printId, registerNo, color, garment, category].some(Boolean)) {
    continue
  }

  if ([printId, registerNo, color, garment, category].some((value) => !value)) {
    throw new Error(`Incomplete print data in Excel row ${rowNumber}`)
  }

  if (seenPrintIds.has(printId)) {
    throw new Error(`Duplicate Print ID "${printId}" in Excel row ${rowNumber}`)
  }
  seenPrintIds.add(printId)

  const imageAlias = ['IMAGE', 'IMAGE URL', 'PHOTO', 'PICTURE'].find((name) => columnByName.has(name))
  const imageColumn = imageAlias ? columnByName.get(imageAlias) : undefined
  const imageValue = imageColumn ? (cells.get(imageColumn) ?? '') : ''
  const image = normalizeImageValue(imageValue, printId)

  printDesigns.push({
    image,
    printId,
    registerNo,
    color,
    category,
    garmentTypeDescription: garment,
    alt: `Print ${printId} in ${color}`,
  })
}

if (printDesigns.length === 0) {
  throw new Error(`No print records found in ${workbookPath}`)
}

const generatedSource = `import type { PrintDesign } from './print-data'\n\nexport const printDesigns: PrintDesign[] = ${JSON.stringify(printDesigns, null, 2)}\n`
writeFileSync(generatedPath, generatedSource, 'utf8')
console.info(`Generated print data for ${printDesigns.length} records.`)
