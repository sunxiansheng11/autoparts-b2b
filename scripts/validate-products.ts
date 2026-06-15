import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import categories from "../src/data/categories.json";

type Row = Record<string, string>;

const csvPath = path.join(process.cwd(), "src/data/products.csv");
const requiredFields = [
  "id",
  "slug",
  "status",
  "category",
  "category_slug",
  "product_name",
  "part_no",
  "moq",
  "lead_time",
  "fob_port",
  "packing",
  "image_main",
  "seo_title",
  "seo_description",
  "updated_at",
];
const validStatuses = new Set(["draft", "published", "hidden"]);
const categorySlugs = new Set(categories.map((category) => category.slug));
const errors: string[] = [];

const rows = parse(fs.readFileSync(csvPath, "utf8"), {
  columns: true,
  skip_empty_lines: true,
  trim: true,
}) as Row[];

const seenIds = new Set<string>();
const seenSlugs = new Set<string>();

for (const [index, row] of rows.entries()) {
  const line = index + 2;

  for (const field of requiredFields) {
    if (!row[field]?.trim()) {
      errors.push(`Line ${line}: required field "${field}" is empty.`);
    }
  }

  if (seenIds.has(row.id)) errors.push(`Line ${line}: duplicate id "${row.id}".`);
  seenIds.add(row.id);

  if (seenSlugs.has(row.slug)) {
    errors.push(`Line ${line}: duplicate slug "${row.slug}".`);
  }
  seenSlugs.add(row.slug);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug || "")) {
    errors.push(`Line ${line}: slug "${row.slug}" must be lowercase kebab-case.`);
  }

  if (!validStatuses.has(row.status)) {
    errors.push(`Line ${line}: invalid status "${row.status}".`);
  }

  if (!categorySlugs.has(row.category_slug)) {
    errors.push(`Line ${line}: category_slug "${row.category_slug}" is not in categories.json.`);
  }

  if (Number.isNaN(Date.parse(row.updated_at || ""))) {
    errors.push(`Line ${line}: updated_at "${row.updated_at}" is not a valid date.`);
  }

  for (const imagePath of [row.image_main, ...(row.images || "").split("|")].filter(Boolean)) {
    const localPath = path.join(process.cwd(), "public", imagePath.replace(/^\//, ""));
    if (!fs.existsSync(localPath)) {
      errors.push(`Line ${line}: image path "${imagePath}" does not exist.`);
    }
  }
}

if (!rows.length) {
  errors.push("No product rows found.");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Validated ${rows.length} products across ${categorySlugs.size} categories.`);
