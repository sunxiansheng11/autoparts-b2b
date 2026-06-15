import { z } from "zod";

export const rfqSchema = z.object({
  company_name: z.string().min(2, "Company name is required").max(120),
  contact_name: z.string().max(120).optional().or(z.literal("")),
  business_email: z.email("Enter a valid business email").max(160),
  whatsapp: z.string().max(80).optional().or(z.literal("")),
  country: z.string().min(2, "Country is required").max(100),
  customer_type: z.string().max(80).optional().or(z.literal("")),
  product_category: z.string().min(2, "Product category is required"),
  product_slug: z.string().max(120).optional().or(z.literal("")),
  part_numbers: z.string().max(3000).optional().or(z.literal("")),
  quantity: z.string().min(1, "Quantity is required").max(120),
  target_price: z.string().max(120).optional().or(z.literal("")),
  destination_port: z.string().max(120).optional().or(z.literal("")),
  packing_requirement: z.string().max(80).optional().or(z.literal("")),
  message: z.string().max(3000).optional().or(z.literal("")),
  source_page: z.string().max(240).optional().or(z.literal("")),
  consent: z.literal("on").or(z.literal(true)),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type RfqInput = z.infer<typeof rfqSchema>;
