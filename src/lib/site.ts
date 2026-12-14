/**
 * Public base URL used for canonical links, Open Graph images and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL in Vercel if you add a custom domain; otherwise
 * Vercel's production URL is used automatically.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
