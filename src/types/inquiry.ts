export type InquiryStatus =
  | "new"
  | "reviewed"
  | "quoted"
  | "sample_requested"
  | "negotiating"
  | "won"
  | "lost"
  | "spam";

export type Inquiry = {
  company_name: string;
  contact_name?: string;
  business_email: string;
  whatsapp?: string;
  country: string;
  customer_type?: string;
  product_category: string;
  product_slug?: string;
  part_numbers?: string;
  quantity: string;
  target_price?: string;
  destination_port?: string;
  packing_requirement?: string;
  message?: string;
  source_page?: string;
};
