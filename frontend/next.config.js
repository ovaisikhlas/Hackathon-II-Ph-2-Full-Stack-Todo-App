/** @type {import('next').NextConfig} */

const nextConfig = {
  // Standard configuration without experimental features that cause issues
  // Turbopack is enabled by default in Next.js 16.1.1, but we'll let it run
  // and handle the errors gracefully in the application code
};

module.exports = nextConfig;