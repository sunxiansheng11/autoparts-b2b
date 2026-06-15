import type { Locale } from "@/lib/i18n";

const steps = {
  en: [
  ["01", "Send OE numbers or photos"],
  ["02", "We check dimensions and application"],
  ["03", "Confirm MOQ, packing, and FOB price"],
  ["04", "Receive quotation and sample terms"],
  ],
  zh: [
    ["01", "发送 OE 号或产品照片"],
    ["02", "我们核对尺寸和适配应用"],
    ["03", "确认 MOQ、包装和 FOB 报价"],
    ["04", "收到报价和样品条款"],
  ],
} satisfies Record<Locale, [string, string][]>;

export function RfqProcess({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {steps[locale].map(([number, title]) => (
        <div className="rounded-lg border border-border bg-white p-5" key={number}>
          <span className="font-mono text-sm font-semibold text-accent-blue">
            {number}
          </span>
          <p className="mt-4 font-semibold text-navy">{title}</p>
        </div>
      ))}
    </div>
  );
}
