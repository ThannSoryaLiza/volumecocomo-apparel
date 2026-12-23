import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const imagesPath = join(projectRoot, 'public', 'images')
const generatedPath = join(projectRoot, 'lib', 'media-catalog.generated.ts')
const supportedImage = /\.(png|jpe?g|webp|svg)$/i

const assets = readdirSync(imagesPath, { withFileTypes: true })
  .filter((entry) => entry.isFile() && supportedImage.test(entry.name))
  .map(({ name }) => {
    const extension = extname(name).toLowerCase()
    const folder =
      name.startsWith('cat-') || name.startsWith('detail-')
        ? 'products'
        : name.includes('logistics') || name.includes('container')
          ? 'logistics'
          : name.includes('showroom') || name.includes('partners')
            ? 'showroom'
            : 'factory'
    const mimeType =
      extension === '.jpg' || extension === '.jpeg'
        ? 'image/jpeg'
        : extension === '.webp'
          ? 'image/webp'
          : extension === '.svg'
            ? 'image/svg+xml'
            : 'image/png'

    return {
      filename: name,
      url: `/images/${name}`,
      folder,
      altText: name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
      mimeType,
      sizeBytes: statSync(join(imagesPath, name)).size,
    }
  })

writeFileSync(
  generatedPath,
  `export const initialMediaAssets = ${JSON.stringify(assets, null, 2)} as const\n`,
  'utf8',
)
console.info(`Generated media catalog for ${assets.length} images.`)
