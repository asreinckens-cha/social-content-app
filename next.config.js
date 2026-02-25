/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Tell Next.js to treat these Node.js-only packages as external
    // so they don't get bundled into the browser
    serverComponentsExternalPackages: ['pdf-parse', 'mammoth'],
  },
}

module.exports = nextConfig
