/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@fancy-ui-lib/fancy-ui'],
  experimental: {
    optimizePackageImports: ['@fancy-ui-lib/fancy-ui']
  }
}

module.exports = nextConfig