// lib/products.ts
import fs from "fs";
import path from "path";

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  cover: string;    // first image
  images: string[]; // all images
  description: string;
};

const PUBLIC_DIR = path.join(process.cwd(), "public");
const PRODUCTS_DIR = path.join(PUBLIC_DIR, "products");
const IMG_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

const NAMES: Record<string, string> = {
  "1": "Hinged Knee Brace",
  "2": "Elastic Knee Support",
  "3": "Patella Stabilizer",
  "4": "Sports Knee Sleeve",
  "5": "Adjustable Knee Strap",
  "6": "Open‑Patella Brace",
  "7": "Reinforced Knee Guard",
};
const SUBTITLE =
  "High-quality 3-layer surgical masks for medical professionals";
const DESC =
  "Our Professional Surgical Masks are designed to meet the highest standards of medical protection. Each mask features a three-layer construction with a fluid-resistant outer layer, high-efficiency filtration middle layer, and soft inner layer for comfort. These masks are ideal for healthcare professionals, dental practitioners, and anyone requiring reliable respiratory protection. The masks are manufactured in ISO‑certified facilities and undergo rigorous quality testing to ensure consistent performance.";

function isImage(file: string) {
  return IMG_EXT.has(path.extname(file).toLowerCase());
}
function sortByNumber(a: string, b: string) {
  const na = parseInt(path.basename(a).match(/\d+/)?.[0] || "0", 10);
  const nb = parseInt(path.basename(b).match(/\d+/)?.[0] || "0", 10);
  return na - nb;
}

export function getAllProductIds(): string[] {
  if (!fs.existsSync(PRODUCTS_DIR)) return [];
  return fs
    .readdirSync(PRODUCTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d+$/.test(d.name))
    .map((d) => d.name)
    .sort((a, b) => Number(a) - Number(b));
}

export function getImagesFor(id: string): string[] {
  const dir = path.join(PRODUCTS_DIR, id);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter(isImage).sort(sortByNumber);
  return files.map((f) => `/products/${id}/${f}`);
}

export function getProduct(id: string): Product | null {
  const images = getImagesFor(id);
  if (!images.length) return null;
  return {
    id,
    name: NAMES[id] ?? `Product ${id}`,
    subtitle: SUBTITLE,
    price: 49.99,
    cover: images[0],
    images,
    description: DESC,
  };
}

export function getProducts(): Product[] {
  return getAllProductIds()
    .map((id) => getProduct(id))
    .filter(Boolean) as Product[];
}
