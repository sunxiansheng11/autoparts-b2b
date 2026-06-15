import site from "@/data/site.json";

export const siteConfig = {
  ...site,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl,
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || site.companyName,
  salesEmail: process.env.NEXT_PUBLIC_SALES_EMAIL || site.salesEmail,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || site.whatsapp,
};

export function absoluteUrl(path = "/") {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
