import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { NeuralBackground } from "../components/ai/neural-background";
import { MobileNav } from "../components/ai/mobile-nav";
import { Upload, Zap, Shield, Sparkles, Check, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

export function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Tezkor natijalar",
      description: "Bir necha soniyada minglab mahsulotlarni tahlil qiling",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Aniq AI tahlil",
      description: "90%+ o'xshashlik aniqligiga ega neural network",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Aqlli tavsiyalar",
      description: "Sizning ehtiyojlaringizga moslashgan AI tavsiyalari",
    },
  ];

  const stats = [
    { value: "10M+", label: "Mahsulotlar bazasi" },
    { value: "95%", label: "Aniqlik darajasi" },
    { value: "0.5s", label: "O'rtacha qidiruv vaqti" },
    { value: "1M+", label: "Foydalanuvchilar" },
  ];

  const pricingPlans = [
    {
      name: "Bepul",
      price: "0",
      features: ["10 qidiruv/oy", "Asosiy AI tahlil", "Email qo'llab-quvvatlash"],
    },
    {
      name: "Pro",
      price: "49,000",
      popular: true,
      features: ["1000 qidiruv/oy", "Kengaytirilgan AI tahlil", "Prioritet qo'llab-quvvatlash", "API kirish"],
    },
    {
      name: "Biznes",
      price: "199,000",
      features: ["Cheksiz qidiruv", "Maxsus AI model", "24/7 qo'llab-quvvatlash", "API + SDK", "Shaxsiy menejer"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B1020] text-white overflow-hidden">
      <NeuralBackground />
      <MobileNav />

      {/* Navbar */}
      <nav className="relative z-10 border-b border-[rgba(139,92,246,0.2)] backdrop-blur-xl bg-[rgba(11,16,32,0.8)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
              VisionFind AI
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:flex items-center gap-6"
          >
            <a href="#features" className="text-white/80 hover:text-white transition-colors">
              Imkoniyatlar
            </a>
            <a href="#pricing" className="text-white/80 hover:text-white transition-colors">
              Narxlar
            </a>
            <Button variant="ghost" onClick={() => navigate("/auth")}>
              Kirish
            </Button>
            <Button
              className="bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]"
              onClick={() => navigate("/dashboard")}
            >
              Boshlash
            </Button>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(139,92,246,0.3)",
                  "0 0 60px rgba(139,92,246,0.5)",
                  "0 0 20px rgba(139,92,246,0.3)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-block px-6 py-2 rounded-full bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.3)]"
            >
              <span className="text-sm font-medium bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                AI Visual Search texnologiyasi
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Mahsulotlarni so'z bilan emas,
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">
                rasm orqali qidiring
              </span>
            </h1>

            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Sun'iy intellekt yordamida bir necha soniyada o'xshash mahsulotlarni toping.
              Computer vision texnologiyasi bilan qidiruv yangi darajaga ko'tariladi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] hover:shadow-[0_0_40px_rgba(139,92,246,0.7)] text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6"
                onClick={() => navigate("/dashboard")}
              >
                <Upload className="w-5 h-5" />
                Rasm yuklash
              </Button>
              <Button size="lg" variant="outline" className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)]">
                Qanday ishlaydi?
              </Button>
            </div>

            {/* Floating Product Previews */}
            <div className="relative h-96 mt-16">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -20, 0],
                    x: [0, Math.sin(i) * 10, 0],
                    rotate: [0, i % 2 === 0 ? 5 : -5, 0],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                  className="absolute"
                  style={{
                    left: `${20 + i * 15}%`,
                    top: `${10 + (i % 2) * 30}%`,
                  }}
                >
                  <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-[#1a2235] to-[#111827] border border-[rgba(139,92,246,0.3)] shadow-[0_0_30px_rgba(139,92,246,0.2)] overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/20" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 px-6 bg-gradient-to-r from-[rgba(139,92,246,0.1)] to-[rgba(6,182,212,0.1)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                Qanday ishlaydi?
              </span>
            </h2>
            <p className="text-xl text-white/70">
              Computer Vision va Neural Network texnologiyalari
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
              >
                <Card className="h-full bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] hover:border-[rgba(139,92,246,0.6)] hover:shadow-[0_0_40px_rgba(139,92,246,0.2)] p-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-white/70">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-32 px-6 bg-gradient-to-b from-transparent to-[rgba(139,92,246,0.05)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                Narxlar
              </span>
            </h2>
            <p className="text-xl text-white/70">
              Har qanday biznes uchun mos plan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-sm font-medium">
                    Mashhur
                  </div>
                )}
                <Card
                  className={`h-full p-8 ${
                    plan.popular
                      ? "bg-gradient-to-b from-[rgba(139,92,246,0.2)] to-[rgba(17,24,39,0.7)] border-[rgba(139,92,246,0.6)] shadow-[0_0_60px_rgba(139,92,246,0.3)]"
                      : "bg-[rgba(17,24,39,0.7)] border-[rgba(139,92,246,0.2)]"
                  } backdrop-blur-xl`}
                >
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-white/60 ml-2">so'm/oy</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-[#06B6D4]" />
                        <span className="text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]"
                        : "bg-[#1a2235] border border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)]"
                    }`}
                  >
                    Boshlash
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] border-none p-16 text-center shadow-[0_0_80px_rgba(139,92,246,0.5)]">
            <h2 className="text-5xl font-bold mb-6">
              Bugun boshlang
            </h2>
            <p className="text-xl text-white/90 mb-8">
              AI bilan mahsulot qidirishning eng zamonaviy usulini sinab ko'ring
            </p>
            <Button
              size="lg"
              className="bg-white text-[#8B5CF6] hover:bg-white/90 text-lg px-12 py-6 font-bold"
              onClick={() => navigate("/dashboard")}
            >
              Bepul boshlash
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[rgba(139,92,246,0.2)] py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-white/60">
          <p>© 2026 VisionFind AI. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  );
}
