import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { getCategories } from "@/lib/categories";
import { getPublishedProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "/",
    "/products",
    "/cross-reference",
    "/rfq",
    "/quality",
    "/packing",
    "/shipping",
    "/contact",
    "/blog",
    "/privacy",
  ];

  return [
    ...staticPages.map((url) => ({ url: absoluteUrl(url) })),
    ...staticPages.map((url) => ({
      url: absoluteUrl(url === "/" ? "/zh" : `/zh${url}`),
    })),
    ...getCategories().map((category) => ({
      url: absoluteUrl(`/products/${category.slug}`),
    })),
    ...getCategories().map((category) => ({
      url: absoluteUrl(`/zh/products/${category.slug}`),
    })),
    ...getPublishedProducts().map((product) => ({
      url: absoluteUrl(`/products/${product.category_slug}/${product.slug}`),
      lastModified: product.updated_at,
    })),
    ...getPublishedProducts().map((product) => ({
      url: absoluteUrl(`/zh/products/${product.category_slug}/${product.slug}`),
      lastModified: product.updated_at,
    })),
    ...blogPosts.map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`) })),
    ...blogPosts.map((post) => ({ url: absoluteUrl(`/zh/blog/${post.slug}`) })),
  ];
}
