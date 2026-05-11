import type { AnalysisResult } from "@/types/search";

type GeminiAnalysis = {
  title?: string;
  category?: string;
  color?: string;
  keywords?: string[];
  query?: string;
  confidence?: number;
};

const GEMINI_MODEL = "gemini-2.5-flash";

function cleanJson(text: string) {
  return text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function normalizeAnalysis(data: GeminiAnalysis, file: File): AnalysisResult {
  const keywords = Array.isArray(data.keywords) && data.keywords.length > 0 ? data.keywords.slice(0, 6) : ["o'xshash mahsulot"];
  const color = typeof data.color === "string" && data.color.trim() ? data.color.trim().toLowerCase() : "aniqlanmadi";
  const title = typeof data.title === "string" && data.title.trim() ? data.title.trim() : "O'xshash mahsulot";
  const category = typeof data.category === "string" && data.category.trim() ? data.category.trim() : "Mahsulot";
  const query =
    typeof data.query === "string" && data.query.trim()
      ? data.query.trim()
      : [color !== "aniqlanmadi" ? color : null, ...keywords.slice(0, 3)].filter(Boolean).join(" ");
  const confidence = Math.min(98, Math.max(60, Number(data.confidence) || 86));

  return {
    id: crypto.randomUUID(),
    title,
    query,
    keywords,
    category,
    color,
    confidence,
    source: "vision-api",
    createdAt: new Date().toISOString(),
    fileName: file.name,
    fileSize: file.size
  };
}

export async function analyzeImageWithGemini(file: File): Promise<AnalysisResult | null> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) return null;

  const bytes = Buffer.from(await file.arrayBuffer()).toString("base64");
  const prompt = `
Analyze this image as an ecommerce visual search engine.
Return only valid JSON, no markdown.
Use Uzbek language for visible text values.
Detect the main purchasable product/object, dominant product color, category, and useful Google Shopping search keywords.
Do not describe the background. If the product is black on a white background, color must be "qora".

JSON shape:
{
  "title": "short product name in Uzbek",
  "category": "category in Uzbek",
  "color": "dominant product color in Uzbek",
  "keywords": ["3 to 6 Uzbek/search-friendly keywords"],
  "query": "best Google search query in Uzbek or common ecommerce terms",
  "confidence": 60-98
}
`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              inline_data: {
                mime_type: file.type || "image/jpeg",
                data: bytes
              }
            },
            { text: prompt }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.2,
        response_mime_type: "application/json"
      }
    })
  });

  if (!response.ok) {
    throw new Error("Gemini API javob bermadi.");
  }

  const payload = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = payload.candidates?.[0]?.content?.parts?.find((part) => part.text)?.text;

  if (!text) {
    throw new Error("Gemini natija qaytarmadi.");
  }

  return normalizeAnalysis(JSON.parse(cleanJson(text)) as GeminiAnalysis, file);
}
