import type { AnalysisResult } from "@/types/search";

type ProductPreset = {
  match: string[];
  title: string;
  category: string;
  keywords: string[];
  color?: string;
};

const presets: ProductPreset[] = [
  {
    match: ["shoe", "sneaker", "kross", "nike", "adidas", "poyabzal"],
    title: "Sport krossovka",
    category: "Poyabzal",
    keywords: ["sport krossovka", "erkaklar poyabzali", "yengil sneaker"],
    color: "oq"
  },
  {
    match: ["watch", "soat", "applewatch", "smartwatch"],
    title: "Aqlli soat",
    category: "Elektronika",
    keywords: ["smart watch", "aqlli soat", "fitness soat"],
    color: "qora"
  },
  {
    match: ["bag", "sumka", "backpack", "ryukzak"],
    title: "Zamonaviy ryukzak",
    category: "Aksessuar",
    keywords: ["noutbuk ryukzak", "zamonaviy sumka", "suv o'tkazmaydigan ryukzak"],
    color: "kulrang"
  },
  {
    match: ["phone", "iphone", "samsung", "telefon", "smartfon"],
    title: "Smartfon",
    category: "Elektronika",
    keywords: ["smartfon", "kamera telefon", "flagman telefon"],
    color: "qora"
  },
  {
    match: ["headphone", "airpods", "earbuds", "quloqchin", "naushnik"],
    title: "Simsiz quloqchin",
    category: "Audio",
    keywords: ["wireless quloqchin", "bluetooth naushnik", "noise cancelling earbuds"],
    color: "oq"
  },
  {
    match: ["laptop", "macbook", "notebook", "noutbuk"],
    title: "Premium noutbuk",
    category: "Kompyuter",
    keywords: ["ultrabook noutbuk", "ish uchun laptop", "premium notebook"],
    color: "kumush"
  },
  {
    match: ["dress", "shirt", "kiyim", "kofta", "jacket", "kurtka"],
    title: "Zamonaviy kiyim",
    category: "Moda",
    keywords: ["zamonaviy kiyim", "casual outfit", "premium fashion"],
    color: "qora"
  }
];

const fallback: ProductPreset = {
  match: [],
  title: "O'xshash mahsulot",
  category: "Mahsulot",
  keywords: ["zamonaviy mahsulot", "o'xshash buyum", "premium product"],
  color: "neytral"
};

function normalizeFileName(fileName: string) {
  return fileName
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[_-]+/g, " ");
}

function findPreset(fileName: string) {
  const normalized = normalizeFileName(fileName);
  return presets.find((preset) => preset.match.some((word) => normalized.includes(word))) ?? fallback;
}

const colorWords = [
  { match: ["black", "qora", "chern", "dark"], value: "qora" },
  { match: ["white", "oq", "bel", "light"], value: "oq" },
  { match: ["gray", "grey", "kulrang", "silver"], value: "kulrang" },
  { match: ["blue", "kok", "ko'k"], value: "ko'k" },
  { match: ["red", "qizil"], value: "qizil" },
  { match: ["green", "yashil"], value: "yashil" }
];

function findColorFromFileName(fileName: string) {
  const normalized = normalizeFileName(fileName);
  return colorWords.find((color) => color.match.some((word) => normalized.includes(word)))?.value;
}

export async function analyzeImageFromFile(file: File, colorHint?: string | null): Promise<AnalysisResult> {
  const preset = findPreset(file.name);
  const confidence = preset === fallback ? 76 : 88 + Math.floor(Math.random() * 9);
  const color = colorHint && colorHint !== "neytral" ? colorHint : findColorFromFileName(file.name) ?? preset.color;
  const queryParts = [color, ...preset.keywords.slice(0, 2)].filter(Boolean);

  return {
    id: crypto.randomUUID(),
    title: preset.title,
    query: queryParts.join(" "),
    keywords: preset.keywords,
    category: preset.category,
    color,
    confidence,
    source: preset === fallback ? "mock-ai" : "filename",
    createdAt: new Date().toISOString(),
    fileName: file.name,
    fileSize: file.size
  };
}
