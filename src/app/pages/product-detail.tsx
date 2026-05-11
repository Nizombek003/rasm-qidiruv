import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { NeuralBackground } from "../components/ai/neural-background";
import { ProductCard } from "../components/ai/product-card";
import {
  ArrowLeft,
  Heart,
  Share2,
  ShoppingCart,
  Sparkles,
  Star,
  TrendingUp,
  Package,
  Truck,
  Shield,
} from "lucide-react";

export function ProductDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  const product = {
    id: 1,
    title: "Premium Wireless Quloqchin",
    price: "750,000 so'm",
    originalPrice: "950,000 so'm",
    rating: 4.8,
    reviews: 234,
    similarity: 94,
    description:
      "Eng yangi wireless texnologiya bilan jihozlangan premium quloqchin. Active Noise Cancellation (ANC), 30 soatgacha batareya va premium audio sifati. Har qanday muhit uchun ideal tanlov.",
    features: [
      "Active Noise Cancellation (ANC)",
      "30 soat batareya",
      "Premium audio sifat",
      "Touch controls",
      "Bluetooth 5.3",
      "Suvga chidamli (IPX4)",
    ],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800",
    ],
  };

  const similarProducts = [
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
      title: "Bluetooth Quloqchin Pro",
      price: "650,000 so'm",
      similarity: 89,
      category: "Audio",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400",
      title: "Sport Quloqchin",
      price: "450,000 so'm",
      similarity: 85,
      category: "Audio",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400",
      title: "Zamonaviy Quloqchin",
      price: "550,000 so'm",
      similarity: 82,
      category: "Audio",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B1020] text-white">
      <NeuralBackground />

      {/* Navbar */}
      <nav className="relative z-10 border-b border-[rgba(139,92,246,0.2)] backdrop-blur-xl bg-[rgba(11,16,32,0.8)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard")}
              className="text-white/80 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
              Orqaga
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                VisionFind AI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="ghost">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Similarity Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Badge className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white border-none text-base px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            {product.similarity}% AI o'xshashlik
          </Badge>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] overflow-hidden p-0">
              <div className="relative aspect-square">
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </Card>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i
                      ? "border-[#8B5CF6] shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                      : "border-[rgba(139,92,246,0.2)] hover:border-[rgba(139,92,246,0.5)]"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Category Badge */}
            <Badge className="bg-[rgba(6,182,212,0.2)] text-[#06B6D4] border-[rgba(6,182,212,0.3)]">
              Audio
            </Badge>

            <div>
              <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-white/20"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-white/80">{product.rating}</span>
                </div>
                <span className="text-white/60">({product.reviews} sharh)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-5xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                  {product.price}
                </span>
                <span className="text-xl text-white/40 line-through">{product.originalPrice}</span>
                <Badge className="bg-[rgba(16,185,129,0.2)] text-[#10B981] border-[rgba(16,185,129,0.3)]">
                  -21%
                </Badge>
              </div>
            </div>

            {/* Description */}
            <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] p-6">
              <p className="text-white/80 leading-relaxed">{product.description}</p>
            </Card>

            {/* Features */}
            <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-[#8B5CF6]" />
                Asosiy xususiyatlar
              </h3>
              <ul className="space-y-3">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                size="lg"
                className="flex-1 bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] hover:shadow-[0_0_40px_rgba(139,92,246,0.7)] text-lg py-6"
              >
                <ShoppingCart className="w-5 h-5" />
                Savatga qo'shish
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)] px-6"
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center p-4 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)]">
                <Truck className="w-6 h-6 text-[#8B5CF6] mx-auto mb-2" />
                <div className="text-xs text-white/60">Bepul yetkazib berish</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.2)]">
                <Shield className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
                <div className="text-xs text-white/60">1 yil kafolat</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)]">
                <TrendingUp className="w-6 h-6 text-[#06B6D4] mx-auto mb-2" />
                <div className="text-xs text-white/60">Eng mashhur</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Card className="bg-gradient-to-br from-[rgba(139,92,246,0.1)] to-[rgba(6,182,212,0.1)] backdrop-blur-xl border-[rgba(139,92,246,0.3)] p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-3">Nima uchun bu mahsulot mos keldi?</h3>
                <p className="text-white/80 mb-4">
                  AI tahlilimiz yuklangan rasmingiz bilan bu mahsulotni 94% o'xshashlik asosida topdi.
                  Dizayn, rang sxemasi, shakl va mahsulot kategoriyasi bo'yicha yuqori mos kelish aniqlandi.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="p-4 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)]">
                    <div className="text-2xl font-bold text-[#8B5CF6] mb-1">97%</div>
                    <div className="text-sm text-white/60">Dizayn o'xshashligi</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)]">
                    <div className="text-2xl font-bold text-[#3B82F6] mb-1">93%</div>
                    <div className="text-sm text-white/60">Rang moslik</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)]">
                    <div className="text-2xl font-bold text-[#06B6D4] mb-1">91%</div>
                    <div className="text-sm text-white/60">Shakl o'xshashligi</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Similar Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">O'xshash mahsulotlar</h2>
              <p className="text-white/60">AI tavsiya etgan boshqa mahsulotlar</p>
            </div>
            <Button variant="outline" className="border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)]">
              Barchasini ko'rish
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
