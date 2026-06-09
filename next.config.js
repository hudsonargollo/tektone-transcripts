/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",       // Static export — required for Cloudflare Pages
  trailingSlash: true,    // Cloudflare Pages serves index.html inside directories
  images: {
    unoptimized: true,    // next/image optimization requires a server; disable for static
  },
}

module.exports = nextConfig
