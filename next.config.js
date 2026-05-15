/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'],
  },
  // Environment variable for your sGTM server URL
  env: {
    NEXT_PUBLIC_SGTM_URL: process.env.NEXT_PUBLIC_SGTM_URL || 'https://your-sgtm-server.com',
    NEXT_PUBLIC_GTM_ID: process.env.NEXT_PUBLIC_GTM_ID || 'GTM-MSQNNK5R',
  },
}

module.exports = nextConfig
