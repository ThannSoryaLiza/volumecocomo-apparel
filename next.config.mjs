/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['node:sqlite', 'mssql'],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
