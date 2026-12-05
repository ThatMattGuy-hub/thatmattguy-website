/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  async redirects() {
    return [{ source: '/portfolio', destination: '/services', permanent: true }]
  },
}

export default nextConfig
