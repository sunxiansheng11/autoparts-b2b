import site from "@/data/site.json";

export const siteConfig = {
  ...site,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl,
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || site.companyName,
  salesEmail: process.env.NEXT_PUBLIC_SALES_EMAIL || site.salesEmail,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || site.whatsapp,
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function absoluteUrl(path = "/") {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function assetPath(path: string) {
  if (!path.startsWith("/") || path.startsWith("http")) return path;
  return `${basePath}${path}`;
}
