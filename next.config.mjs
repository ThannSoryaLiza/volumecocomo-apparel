/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['node:sqlite', 'mssql', 'msnodesqlv8'],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
