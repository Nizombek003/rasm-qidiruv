import Link from "next/link";
import { ArrowRight, Check, Shield, Sparkles, Upload, Zap } from "lucide-react";
import { NeuralBackground } from "@/components/ai/neural-background";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Tezkor natijalar",
    description: "Rasm yuklang, AI kalit so'zlarni yaratadi va Google natijalariga olib boradi."
  },
  {
    icon: Shield,
    title: "Ishonchli MVP",
    description: "Vision API mavjud bo'lmasa ham filename parsing va mock AI fallback ishlaydi."
  },
  {
    icon: Sparkles,
    title: "Aqlli tavsiyalar",
    description: "Kategoriya, rang, mahsulot turi va confidence foizi bilan natija ko'rsatadi."
  }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B1020] text-white">
      <NeuralBackground />
      <nav className="relative z-10 border-b border-[rgba(139,92,246,0.2)] bg-[#0B1020]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4]">
              <Sparkles className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] sm:text-2xl">
              VisionFind AI
            </span>
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            <a className="text-sm text-white/70 transition hover:text-white" href="#features">
              Imkoniyatlar
            </a>
            <a className="text-sm text-white/70 transition hover:text-white" href="#pricing">
              Narxlar
            </a>
          </div>
          <Button asChild>
            <Link href="/dashboard">Boshlash</Link>
          </Button>
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            Mahsulotlarni so'z bilan emas,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
              rasm orqali qidiring
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Rasm yuklang, VisionFind AI mahsulotga oid kalit so'zlarni ajratadi va sizni mos Google qidiruv yoki Shopping natijalariga yo'naltiradi.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                <Upload className="h-5 w-5" />
                Rasm yuklash
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#features">Qanday ishlaydi?</a>
            </Button>
          </div>
        </div>

        <Card className="glass-panel relative overflow-hidden p-5">
          <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 via-transparent to-[#06B6D4]/20" />
          <div className="relative rounded-2xl border border-white/10 bg-black/25 p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-white/65">AI Visual Search</span>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">AI faol</span>
            </div>
            <div className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-[#8B5CF6]/40 bg-[#0B1020]/80">
              <div className="text-center">
                <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] shadow-[0_0_54px_rgba(139,92,246,0.45)]">
                  <Sparkles className="h-11 w-11" />
                </div>
                <p className="text-xl font-semibold">O'xshash mahsulot topildi</p>
                <p className="mt-2 text-white/55">oq sport krossovka premium sneaker</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {["94% aniqlik", "5 kalit so'z", "Google redirect"].map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center text-sm text-white/72">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section id="features" className="relative z-10 px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">
            Qidiruv natijalari bir necha bosqichda
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="glass-panel p-7 transition hover:border-[#8B5CF6]/70 hover:shadow-[0_0_42px_rgba(139,92,246,0.18)]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4]">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-white/65">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="relative z-10 px-5 py-24">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] p-8 text-center shadow-[0_0_80px_rgba(139,92,246,0.42)] sm:p-14">
          <h2 className="text-3xl font-bold sm:text-5xl">Bugun sinab ko'ring</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/88">MVP bepul ishlaydi: rasm yuklash, AI tahlil simulyatsiyasi, kalit so'z va Google redirect tayyor.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 text-sm">
            {["Dark mode", "Drag & drop", "Search history"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2">
                <Check className="h-4 w-4" />
                {item}
              </span>
            ))}
          </div>
          <Button className="mt-8 bg-white text-[#6D28D9] hover:bg-white/90" size="lg" asChild>
            <Link href="/dashboard">
              Bepul boshlash
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
