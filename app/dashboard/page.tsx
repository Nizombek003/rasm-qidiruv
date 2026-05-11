"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Clock, History, Home, RotateCcw, Search, Settings, Sparkles, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { AIScanner } from "@/components/ai/ai-scanner";
import { NeuralBackground } from "@/components/ai/neural-background";
import { SearchActions } from "@/components/ai/search-actions";
import { UploadZone } from "@/components/ai/upload-zone";
import { detectDominantColor } from "@/lib/image-color";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useSearchHistory } from "@/hooks/use-search-history";
import type { AnalysisResult, AnalysisStatus } from "@/types/search";

export default function DashboardPage() {
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { items, addItem, clear } = useSearchHistory();

  const isBusy = status === "uploading" || status === "analyzing";

  useEffect(() => {
    if (!isBusy) return;
    setProgress(0);
    const interval = window.setInterval(() => {
      setProgress((value) => Math.min(value + 5, status === "uploading" ? 62 : 96));
    }, 120);
    return () => window.clearInterval(interval);
  }, [isBusy, status]);

  const suggestedKeywords = useMemo(() => result?.keywords ?? ["sport krossovka", "smart watch", "wireless quloqchin"], [result]);

  const handleUpload = async (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    setImageUrl(previewUrl);
    setFileName(file.name);
    setResult(null);
    setStatus("uploading");

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 850));
      setStatus("analyzing");
      const colorHint = await detectDominantColor(file).catch(() => null);

      const formData = new FormData();
      formData.append("image", file);
      if (colorHint) formData.append("colorHint", colorHint);
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        throw new Error(payload.error ?? "Tahlil bajarilmadi.");
      }

      const analysis = (await response.json()) as AnalysisResult;
      await new Promise((resolve) => window.setTimeout(resolve, 1300));
      setResult(analysis);
      setProgress(100);
      setStatus("done");
      addItem({ ...analysis, imageUrl: previewUrl });
      toast.success("O'xshash mahsulot topildi");
    } catch (error) {
      setStatus("error");
      toast.error(error instanceof Error ? error.message : "Xatolik yuz berdi.");
    }
  };

  const reset = () => {
    setStatus("idle");
    setProgress(0);
    setResult(null);
    setFileName("");
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl(null);
  };

  return (
    <main className="min-h-screen bg-[#0B1020] text-white lg:flex">
      <NeuralBackground />
      <AIScanner isScanning={status === "analyzing"} progress={progress} />

      <aside className="relative z-10 hidden w-72 shrink-0 border-r border-[rgba(139,92,246,0.2)] bg-[#111827]/82 p-6 backdrop-blur-xl lg:flex lg:flex-col">
        <Link href="/" className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4]">
            <Sparkles className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">VisionFind AI</span>
        </Link>

        <nav className="space-y-2">
          {[
            { icon: Search, label: "Qidiruv", active: true },
            { icon: History, label: "Tarix" },
            { icon: BarChart3, label: "Statistika" },
            { icon: Settings, label: "Sozlamalar" }
          ].map((item) => (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-medium transition ${
                item.active ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" : "text-white/68 hover:bg-white/8 hover:text-white"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
          <Button className="mt-2 w-full justify-start" variant="ghost" asChild>
            <Link href="/">
              <Home className="h-5 w-5" />
              Bosh sahifa
            </Link>
          </Button>
        </nav>

        <div className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white/58">Qidiruv tarixi</h3>
            {items.length > 0 && (
              <button onClick={clear} className="text-xs text-white/42 hover:text-white">
                Tozalash
              </button>
            )}
          </div>
          <div className="space-y-2">
            {items.slice(0, 4).map((item) => (
              <button key={item.id} className="w-full rounded-xl border border-white/8 bg-white/5 p-3 text-left transition hover:border-[#8B5CF6]/45">
                <div className="flex items-center justify-between gap-2">
                  <span className="line-clamp-1 text-sm font-medium">{item.title}</span>
                  <Badge>{item.confidence}%</Badge>
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-white/42">
                  <Clock className="h-3 w-3" />
                  {new Date(item.createdAt).toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" })}
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <section className="relative z-10 min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-[rgba(139,92,246,0.2)] bg-[#0B1020]/82 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold">AI Mahsulot Qidiruv</h1>
              <p className="text-sm text-white/58">Rasm orqali Google qidiruv va Shopping natijalariga tez o'ting.</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="border-emerald-400/30 bg-emerald-400/12 text-emerald-300">
                <span className="mr-2 h-2 w-2 rounded-full bg-emerald-300" />
                AI faol
              </Badge>
              <Button variant="outline" onClick={reset}>
                <RotateCcw className="h-4 w-4" />
                Yangi yuklash
              </Button>
            </div>
          </div>
        </header>

        <div className="space-y-8 p-5 sm:p-8">
          {!imageUrl ? (
            <UploadZone onUpload={handleUpload} disabled={isBusy} />
          ) : (
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass-panel overflow-hidden p-5 sm:p-6">
                <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                  <div className="relative">
                    <img src={imageUrl} alt="Yuklangan rasm" className="h-72 w-full rounded-2xl border border-[#8B5CF6]/35 object-cover lg:h-72" />
                    <button onClick={reset} className="absolute right-3 top-3 rounded-full bg-black/65 p-2 transition hover:bg-black/85">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm text-white/50">{fileName}</p>
                        <h2 className="mt-1 text-2xl font-bold">{result ? "O'xshash mahsulot topildi" : "Rasm yuklanmoqda"}</h2>
                      </div>
                      {result && <Badge className="w-fit">{result.confidence}% AI ishonchlilik</Badge>}
                    </div>

                    {isBusy && (
                      <div className="mt-6">
                        <div className="mb-2 flex justify-between text-sm text-white/60">
                          <span>{status === "uploading" ? "Yuklanmoqda" : "AI tahlil qilmoqda"}</span>
                          <span>{progress}%</span>
                        </div>
                        <Progress value={progress} />
                      </div>
                    )}

                    {result && (
                      <div className="mt-6 space-y-6">
                        <div className="grid gap-3 sm:grid-cols-3">
                          <Metric label="Kategoriya" value={result.category} />
                          <Metric label="Rang" value={result.color ?? "aniqlanmadi"} />
                          <Metric label="Tahlil turi" value={result.source === "vision-api" ? "Gemini Vision" : "AI simulyatsiya"} />
                        </div>
                        {result.note && (
                          <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-4 text-sm text-amber-100">
                            {result.note}
                          </div>
                        )}
                        <div>
                          <p className="mb-3 text-sm font-semibold text-white/58">Tavsiya qilingan kalit so'zlar</p>
                          <div className="flex flex-wrap gap-2">
                            {result.keywords.map((keyword) => (
                              <Badge key={keyword} className="border-[#06B6D4]/30 bg-[#06B6D4]/12 text-[#67E8F9]">
                                {keyword}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="rounded-2xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 p-4">
                          <p className="text-sm text-white/56">Google uchun yaratilgan query</p>
                          <p className="mt-1 break-words text-lg font-semibold">{result.query}</p>
                        </div>
                        <SearchActions query={result.query} />
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
            <Card className="glass-panel p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold">Qidiruv natijalari</h2>
                <Badge>{result ? "tayyor" : "kutilmoqda"}</Badge>
              </div>
              {result ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {suggestedKeywords.map((keyword, index) => (
                    <div key={keyword} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4]">
                        <Search className="h-5 w-5" />
                      </div>
                      <p className="font-semibold">{keyword}</p>
                      <p className="mt-1 text-sm text-white/50">{Math.max(result.confidence - index * 4, 60)}% moslik</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-3">
                  {[0, 1, 2].map((item) => (
                    <div key={item} className="h-32 animate-pulse rounded-2xl bg-white/7" />
                  ))}
                </div>
              )}
            </Card>

            <Card className="glass-panel p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold">Yuklangan rasmlar</h2>
                <Badge>{items.length}</Badge>
              </div>
              <div className="space-y-3">
                {items.length === 0 ? (
                  <p className="text-sm text-white/55">Hali tarix yo'q. Birinchi rasmni yuklang.</p>
                ) : (
                  items.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                      <Image src={item.imageUrl} alt={item.title} width={54} height={54} className="h-14 w-14 rounded-xl object-cover" unoptimized />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{item.title}</p>
                        <p className="truncate text-xs text-white/45">{item.query}</p>
                      </div>
                      <span className="text-sm font-bold text-[#06B6D4]">{item.confidence}%</span>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs text-white/45">{label}</p>
      <p className="mt-1 truncate text-lg font-bold">{value}</p>
    </div>
  );
}
