export type Locale = "en" | "zh";

export function localeFromPath(pathname: string): Locale {
  return pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";
}

export function withLocale(path: string, locale: Locale) {
  if (locale === "en") return path;
  return path === "/" ? "/zh" : `/zh${path}`;
}

export function alternateLocalePath(pathname: string, target: Locale) {
  const cleanPath = pathname === "/zh" ? "/" : pathname.replace(/^\/zh(?=\/)/, "");
  return withLocale(cleanPath || "/", target);
}

export const categoryZh: Record<string, { name: string; description: string }> = {
  "oil-filters": {
    name: "机油滤清器",
    description: "适合进口商和分销商目录的旋装式与纸芯式机油滤清器。",
  },
  "air-filters": {
    name: "空气滤清器",
    description: "面向快消售后市场的板式、圆形空气滤清器产品线。",
  },
  "cabin-filters": {
    name: "空调滤清器",
    description: "乘用车空调滤清器与活性炭滤芯，适合零售和电商渠道。",
  },
  "fuel-filters": {
    name: "燃油滤清器",
    description: "内置式、管路式和柴油燃油滤清器的询盘与配套支持。",
  },
  "wiper-blades": {
    name: "雨刷片",
    description: "通用、无骨、混合式和后雨刷片，适合批发和电商卖家。",
  },
};

export function categoryName(slug: string, fallback: string, locale: Locale) {
  return locale === "zh" ? categoryZh[slug]?.name || fallback : fallback;
}

export function categoryDescription(
  slug: string,
  fallback: string,
  locale: Locale,
) {
  return locale === "zh" ? categoryZh[slug]?.description || fallback : fallback;
}
