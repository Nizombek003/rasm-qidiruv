import { NextResponse } from "next/server";
import { analyzeImageFromFile } from "@/services/analyze-image";
import { analyzeImageWithGemini } from "@/services/gemini-vision";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Rasm topilmadi." }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Fayl rasm bo'lishi kerak." }, { status: 400 });
    }

    const colorHint = formData.get("colorHint");
    const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
    let geminiError: string | null = null;
    let geminiResult = null;

    if (hasGeminiKey) {
      try {
        geminiResult = await analyzeImageWithGemini(file);
      } catch (error) {
        geminiError = error instanceof Error ? error.message : "Gemini API xatosi.";
      }
    }

    const result =
      geminiResult ??
      ({
        ...(await analyzeImageFromFile(file, typeof colorHint === "string" ? colorHint : null)),
        note: hasGeminiKey ? geminiError ?? "Gemini natija qaytarmadi." : "GEMINI_API_KEY topilmadi."
      });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "AI tahlilda xatolik yuz berdi." }, { status: 500 });
  }
}
