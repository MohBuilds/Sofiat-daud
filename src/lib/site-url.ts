/** One origin for social previews, canonical links, robots and the sitemap. */
export function getSiteUrl(): URL | undefined {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const value = configured || vercelHost;
  if (!value) return undefined;

  const url = new URL(value.includes("://") ? value : `https://${value}`);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("The portfolio site URL must use HTTP or HTTPS.");
  }
  return new URL(url.origin);
}
