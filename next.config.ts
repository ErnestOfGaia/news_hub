import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  // SQLite requires server-only — mark it external to avoid webpack bundling issues
  serverExternalPackages: ['better-sqlite3'],

  // 2026-09-11 — frame-ancestors (routed in from the MCOS mini-app audit, 2026-08-04).
  // The editor at /admin is login-gated and the site served NO frame headers, so a
  // logged-in editor was clickjackable while any page could iframe the site. The
  // MCOS shell embeds this site cross-origin at mechanicalcupcakes.fun/newshub, so
  // 'self' alone would break that embed: the apex must be named. Same value and
  // same reasoning as apps/pennypost/nginx.conf and apps/ochi/ochi-app/next.config.ts
  // in the MCOS repo. (No X-Frame-Options: SAMEORIGIN has no origin-list form.)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value:
              "frame-ancestors 'self' https://mechanicalcupcakes.fun https://www.mechanicalcupcakes.fun",
          },
        ],
      },
    ]
  },

  // Ticket 9 — 2026-05-28: 308 permanent redirects for renamed dispatch routes.
  // pelican → beacon, gremlin → static (character rename, Trewkat-approved through 2027).
  // Old inbound links (bookmarks, social shares) continue to work.
  async redirects() {
    return [
      {
        source: '/dispatch/pelican',
        destination: '/dispatch/beacon',
        permanent: true, // 308
      },
      {
        source: '/dispatch/pelican/:slug',
        destination: '/dispatch/beacon/:slug',
        permanent: true, // 308
      },
      {
        source: '/dispatch/gremlin',
        destination: '/dispatch/static',
        permanent: true, // 308
      },
      {
        source: '/dispatch/gremlin/:slug',
        destination: '/dispatch/static/:slug',
        permanent: true, // 308
      },
    ]
  },
}

export default nextConfig
