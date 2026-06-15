"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Send } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

const categories = [
  ["Oil Filters", "机油滤清器"],
  ["Air Filters", "空气滤清器"],
  ["Cabin Filters", "空调滤清器"],
  ["Fuel Filters", "燃油滤清器"],
  ["Wiper Blades", "雨刷片"],
  ["Mixed auto parts", "混合汽配产品"],
];

export function RfqForm({ locale = "en" }: { locale?: Locale }) {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    if (data.website) {
      setStatus("success");
      return;
    }

    const subject = encodeURIComponent(
      `RFQ - ${String(data.company_name || "New buyer")} - ${String(
        data.product_category || "Auto parts",
      )}`,
    );
    const body = encodeURIComponent(formatMailBody(data, locale));

    window.location.href = `mailto:${siteConfig.salesEmail}?subject=${subject}&body=${body}`;
    setStatus("success");
    setMessage(
      locale === "zh"
        ? "邮件客户端已打开。请检查邮件内容并点击发送。"
        : "Your email app has opened. Please review the message and send it.",
    );
  }

  const productSlug = searchParams.get("product") || "";
  const selectedCategory = searchParams.get("category") || "";

  return (
    <form
      className="grid gap-5 rounded-lg border border-border bg-white p-5 shadow-sm md:p-7"
      onSubmit={handleSubmit}
    >
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} />
      <input name="product_slug" type="hidden" value={productSlug} />
      <input name="source_page" type="hidden" value={locale === "zh" ? "/zh/rfq" : "/rfq"} />
      <div className="grid gap-5 md:grid-cols-2">
        <Field label={locale === "zh" ? "公司名称" : "Company name"} name="company_name" required />
        <Field label={locale === "zh" ? "联系人" : "Contact name"} name="contact_name" />
        <Field label={locale === "zh" ? "商务邮箱" : "Business email"} name="business_email" required type="email" />
        <Field label={locale === "zh" ? "WhatsApp / 电话" : "WhatsApp / phone"} name="whatsapp" />
        <Field label={locale === "zh" ? "国家" : "Country"} name="country" required />
        <label className="grid gap-2 text-sm font-medium text-navy">
          {locale === "zh" ? "客户类型" : "Customer type"}
          <select className="h-12 rounded-md border border-border px-3" name="customer_type">
            <option value="">{locale === "zh" ? "请选择类型" : "Select type"}</option>
            <option>{locale === "zh" ? "进口商" : "Importer"}</option>
            <option>{locale === "zh" ? "分销商" : "Distributor"}</option>
            <option>{locale === "zh" ? "批发商" : "Wholesaler"}</option>
            <option>{locale === "zh" ? "电商卖家" : "E-commerce seller"}</option>
            <option>{locale === "zh" ? "维修连锁" : "Repair chain"}</option>
            <option>{locale === "zh" ? "其他" : "Other"}</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          {locale === "zh" ? "产品分类" : "Product category"}
          <select
            className="h-12 rounded-md border border-border px-3"
            defaultValue={selectedCategory}
            name="product_category"
            required
          >
            <option value="">{locale === "zh" ? "请选择分类" : "Select category"}</option>
            {categories.map(([value, label]) => (
              <option key={value} value={value}>
                {locale === "zh" ? label : value}
              </option>
            ))}
          </select>
        </label>
        <Field label={locale === "zh" ? "采购数量" : "Quantity"} name="quantity" required />
        <Field label={locale === "zh" ? "目标价格" : "Target price"} name="target_price" />
        <Field label={locale === "zh" ? "目的港" : "Destination port"} name="destination_port" />
        <label className="grid gap-2 text-sm font-medium text-navy">
          {locale === "zh" ? "包装要求" : "Packing requirement"}
          <select
            className="h-12 rounded-md border border-border px-3"
            name="packing_requirement"
          >
            <option>{locale === "zh" ? "暂不确定" : "Not sure"}</option>
            <option>{locale === "zh" ? "中性包装" : "Neutral"}</option>
            <option>{locale === "zh" ? "定制包装" : "Custom"}</option>
            <option>{locale === "zh" ? "彩盒" : "Color box"}</option>
            <option>{locale === "zh" ? "散装" : "Bulk"}</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-navy">
        {locale === "zh" ? "零件号 / OE 号码" : "Part numbers / OE numbers"}
        <textarea
          className="min-h-28 rounded-md border border-border p-3"
          name="part_numbers"
          placeholder={
            locale === "zh"
              ? "粘贴 OE 号、供应商参考号或现有采购清单。"
              : "Paste OE numbers, supplier references, or current part list."
          }
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-navy">
        {locale === "zh" ? "补充说明" : "Message"}
        <textarea
          className="min-h-28 rounded-md border border-border p-3"
          name="message"
          placeholder={
            locale === "zh"
              ? "说明目标市场、包装、样品和交期要求。"
              : "Tell us market, packing, sample, and timeline requirements."
          }
        />
      </label>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input className="mt-1" name="consent" required type="checkbox" />
        {locale === "zh"
          ? "我同意就本询盘被联系，并理解报价需在 OE、数量和包装确认后提供。"
          : "I agree to be contacted about this RFQ and understand that pricing is confirmed after OE, quantity, and packing review."}
      </label>
      <button
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent-orange px-5 font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
        disabled={status === "loading"}
        type="submit"
      >
        <Send className="h-4 w-4" />
        {status === "loading"
          ? locale === "zh"
            ? "提交中..."
            : "Sending..."
          : locale === "zh"
            ? "提交询盘"
            : "Submit RFQ"}
      </button>
      {message ? (
        <p
          className={`rounded-md p-4 text-sm ${
            status === "success"
              ? "bg-teal-50 text-success"
              : "bg-orange-50 text-warning"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

function formatMailBody(data: Record<string, FormDataEntryValue>, locale: Locale) {
  const labels: Record<string, string> =
    locale === "zh"
      ? {
          company_name: "公司名称",
          contact_name: "联系人",
          business_email: "商务邮箱",
          whatsapp: "WhatsApp / 电话",
          country: "国家",
          customer_type: "客户类型",
          product_category: "产品分类",
          product_slug: "产品页面",
          part_numbers: "零件号 / OE 号码",
          quantity: "采购数量",
          target_price: "目标价格",
          destination_port: "目的港",
          packing_requirement: "包装要求",
          message: "补充说明",
          source_page: "来源页面",
        }
      : {
          company_name: "Company name",
          contact_name: "Contact name",
          business_email: "Business email",
          whatsapp: "WhatsApp / phone",
          country: "Country",
          customer_type: "Customer type",
          product_category: "Product category",
          product_slug: "Product page",
          part_numbers: "Part numbers / OE numbers",
          quantity: "Quantity",
          target_price: "Target price",
          destination_port: "Destination port",
          packing_requirement: "Packing requirement",
          message: "Message",
          source_page: "Source page",
        };

  const intro =
    locale === "zh"
      ? "您好，我想咨询以下汽车配件产品："
      : "Hello, I would like to request a quote for the following auto parts:";

  const rows = Object.entries(labels)
    .map(([key, label]) => {
      const value = String(data[key] || "").trim();
      return value ? `${label}: ${value}` : "";
    })
    .filter(Boolean);

  return `${intro}\n\n${rows.join("\n")}\n\n${
    locale === "zh"
      ? "请回复 MOQ、样品条款、交期、包装方式和 FOB 报价。"
      : "Please reply with MOQ, sample terms, lead time, packing options, and FOB quotation."
  }`;
}

function Field({
  label,
  name,
  required,
  type = "text",
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-navy">
      {label}
      <input
        className="h-12 rounded-md border border-border px-3"
        name={name}
        required={required}
        type={type}
      />
    </label>
  );
}
