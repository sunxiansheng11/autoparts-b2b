import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { rfqSchema } from "@/lib/validators";

export const runtime = "nodejs";

const rateStore = new Map<string, { count: number; resetAt: number }>();

function hash(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function checkRateLimit(key: string) {
  const now = Date.now();
  const current = rateStore.get(key);
  if (!current || current.resetAt < now) {
    rateStore.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  current.count += 1;
  return current.count <= 5;
}

async function saveMockInquiry(payload: Record<string, unknown>) {
  const file = path.join(process.cwd(), ".mock-inquiries.json");
  let existing: unknown[] = [];
  try {
    existing = JSON.parse(await fs.readFile(file, "utf8")) as unknown[];
  } catch {
    existing = [];
  }
  existing.push({ id: crypto.randomUUID(), created_at: new Date().toISOString(), ...payload });
  await fs.writeFile(file, JSON.stringify(existing, null, 2));
}

export async function POST(request: Request) {
  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "local";
  const ipHash = hash(ip);

  if (!checkRateLimit(ipHash)) {
    return NextResponse.json(
      { ok: false, error: "Too many RFQ attempts. Please try again later." },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = rfqSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid RFQ data." },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { consent, website, ...input } = parsed.data;
  void consent;
  void website;
  const payload = {
    ...input,
    contact_name: input.contact_name || null,
    whatsapp: input.whatsapp || null,
    customer_type: input.customer_type || null,
    product_slug: input.product_slug || null,
    part_numbers: input.part_numbers || null,
    target_price: input.target_price || null,
    destination_port: input.destination_port || null,
    packing_requirement: input.packing_requirement || null,
    message: input.message || null,
    source_page: input.source_page || null,
    user_agent: headerList.get("user-agent") || null,
    ip_hash: ipHash,
    status: "new",
  };

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("inquiries").insert(payload);
    if (error) {
      return NextResponse.json(
        { ok: false, error: "RFQ could not be saved. Please email sales directly." },
        { status: 500 },
      );
    }
  } else {
    await saveMockInquiry(payload);
  }

  return NextResponse.json({ ok: true });
}
