export type ProductStatus = "draft" | "published" | "hidden";

export type Product = {
  id: string;
  slug: string;
  status: ProductStatus;
  featured: boolean;
  sort_order: number;
  category: string;
  category_slug: string;
  product_name: string;
  short_name: string;
  part_no: string;
  oe_numbers: string[];
  cross_references: string[];
  application: string;
  vehicle_make: string;
  vehicle_model: string;
  year_range: string;
  dimensions: string;
  material: string;
  filtration_media: string;
  blade_type: string;
  size_inches: string;
  size_mm: string;
  moq: string;
  sample_available: string;
  lead_time: string;
  fob_port: string;
  packing: string;
  carton_size: string;
  gross_weight: string;
  net_weight: string;
  image_main: string;
  images: string[];
  certificates: string;
  tags: string[];
  seo_title: string;
  seo_description: string;
  updated_at: string;
};

export type ProductRow = Omit<
  Product,
  "featured" | "sort_order" | "oe_numbers" | "cross_references" | "images" | "tags"
> & {
  featured: string;
  sort_order: string;
  oe_numbers: string;
  cross_references: string;
  images: string;
  tags: string;
};

export type Category = {
  name: string;
  slug: string;
  description: string;
  hero: string;
  applications: string[];
  faqs: { question: string; answer: string }[];
};
