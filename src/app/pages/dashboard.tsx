import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { AIScanner } from "../components/ai/ai-scanner";
import { NeuralBackground } from "../components/ai/neural-background";
import { UploadZone } from "../components/ai/upload-zone";
import { ProductCard } from "../components/ai/product-card";
import {
  Upload,
  Search,
  Filter,
  Clock,
  TrendingUp,
  Sparkles,
  ChevronDown,
  X,
  Home,
  BarChart3,
  Settings,
  LogOut,
  History,
} from "lucide-react";
import { useNavigate } from "react-router";

export function DashboardPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [hasResults, setHasResults] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
      setIsScanning(true);
      setTimeout(() => {
        setIsScanning(false);
        setHasResults(true);
      }, 3000);
    };
    reader.readAsDataURL(file);
  };

  const mockResults = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      title: "Premium Wireless Quloqchin",
      price: "750,000 so'm",
      similarity: 94,
      category: "Audio",
    },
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
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=400",
      title: "Gaming Quloqchin RGB",
      price: "850,000 so'm",
      similarity: 78,
      category: "Gaming",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1577174881658-0f30157d8845?w=400",
      title: "Studio Quloqchin",
      price: "1,200,000 so'm",
      similarity: 75,
      category: "Pro Audio",
    },
  ];

  const searchHistory = [
    { query: "Wireless quloqchin", time: "5 daqiqa oldin", results: 124 },
    { query: "Smartfon", time: "1 soat oldin", results: 89 },
    { query: "Noutbuk", time: "2 soat oldin", results: 234 },
  ];

  return (
    <div className="min-h-screen bg-[#0B1020] text-white flex">
      <NeuralBackground />
      <AIScanner isScanning={isScanning} />

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-72 border-r border-[rgba(139,92,246,0.2)] bg-[rgba(17,24,39,0.8)] backdrop-blur-xl p-6 flex flex-col relative z-10"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
            VisionFind AI
          </span>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 flex-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white font-medium">
            <Search className="w-5 h-5" />
            Qidiruv
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-[rgba(139,92,246,0.1)] hover:text-white transition-all">
            <History className="w-5 h-5" />
            Tarix
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-[rgba(139,92,246,0.1)] hover:text-white transition-all"
          >
            <Home className="w-5 h-5" />
            Bosh sahifa
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-[rgba(139,92,246,0.1)] hover:text-white transition-all">
            <BarChart3 className="w-5 h-5" />
            Statistika
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-[rgba(139,92,246,0.1)] hover:text-white transition-all">
            <Settings className="w-5 h-5" />
            Sozlamalar
          </button>
        </nav>

        {/* Search History */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-white/60 mb-3">Qidiruv tarixi</h3>
          <div className="space-y-2">
            {searchHistory.slice(0, 3).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-3 rounded-lg bg-[rgba(139,92,246,0.05)] border border-[rgba(139,92,246,0.1)] hover:border-[rgba(139,92,246,0.3)] cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{item.query}</span>
                  <Badge className="bg-[rgba(139,92,246,0.2)] text-[#8B5CF6] border-none text-xs">
                    {item.results}
                  </Badge>
                </div>
                <div className="text-xs text-white/40 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {item.time}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* User Profile */}
        <div className="pt-6 border-t border-[rgba(139,92,246,0.2)]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
              <span className="text-sm font-bold">JD</span>
            </div>
            <div className="flex-1">
              <div className="font-medium">Javohir Dev</div>
              <div className="text-xs text-white/60">Pro Plan</div>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white/70 hover:bg-[rgba(139,92,246,0.1)] hover:text-white transition-all">
            <LogOut className="w-4 h-4" />
            <span className="text-sm">Chiqish</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-[rgba(11,16,32,0.8)] backdrop-blur-xl border-b border-[rgba(139,92,246,0.2)] px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">AI Mahsulot Qidiruv</h1>
              <p className="text-sm text-white/60">Rasm orqali o'xshash mahsulotlarni toping</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-[rgba(16,185,129,0.2)] text-[#10B981] border-[rgba(16,185,129,0.3)] px-4 py-2">
                <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse mr-2" />
                AI faol
              </Badge>
              <Button variant="outline" className="border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)]">
                <Upload className="w-4 h-4" />
                Yangi yuklash
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Upload Zone or Selected Image */}
          {!selectedImage ? (
            <UploadZone onUpload={handleUpload} />
          ) : (
            <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] p-6">
              <div className="flex items-start gap-6">
                <div className="relative group">
                  <img
                    src={selectedImage}
                    alt="Uploaded"
                    className="w-64 h-64 object-cover rounded-xl border-2 border-[rgba(139,92,246,0.3)]"
                  />
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      setHasResults(false);
                    }}
                    className="absolute top-2 right-2 p-2 rounded-full bg-black/60 hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                  {hasResults && (
                    <div className="absolute bottom-2 left-2 right-2 p-3 rounded-lg bg-black/60 backdrop-blur-sm">
                      <div className="text-xs text-white/80 mb-1">AI Tahlil</div>
                      <div className="text-lg font-bold text-white">94% o'xshashlik</div>
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Yuklangan rasm</h3>
                    <p className="text-white/60">
                      AI tahlil tugallandi. {mockResults.length} ta o'xshash mahsulot topildi.
                    </p>
                  </div>

                  {hasResults && (
                    <div className="flex flex-wrap gap-3">
                      <Badge className="bg-[rgba(139,92,246,0.2)] text-[#8B5CF6] border-[rgba(139,92,246,0.3)]">
                        Kategoriya: Audio
                      </Badge>
                      <Badge className="bg-[rgba(59,130,246,0.2)] text-[#3B82F6] border-[rgba(59,130,246,0.3)]">
                        Rang: Qora
                      </Badge>
                      <Badge className="bg-[rgba(6,182,212,0.2)] text-[#06B6D4] border-[rgba(6,182,212,0.3)]">
                        Stil: Zamonaviy
                      </Badge>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="text-center p-4 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)]">
                      <div className="text-2xl font-bold text-[#8B5CF6]">{mockResults.length}</div>
                      <div className="text-xs text-white/60">Topildi</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.2)]">
                      <div className="text-2xl font-bold text-[#10B981]">0.8s</div>
                      <div className="text-xs text-white/60">Vaqt</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)]">
                      <div className="text-2xl font-bold text-[#06B6D4]">94%</div>
                      <div className="text-xs text-white/60">Aniqlik</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Results */}
          {hasResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {/* Filters */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-bold">O'xshash mahsulotlar</h2>
                  <Badge className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white border-none">
                    {mockResults.length} natija
                  </Badge>
                </div>

                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" className="border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)]">
                    <Filter className="w-4 h-4" />
                    Filtrlar
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)]">
                    <TrendingUp className="w-4 h-4" />
                    O'xshashlik bo'yicha
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockResults.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    <ProductCard {...product} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI Insights */}
          {hasResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-[rgba(139,92,246,0.1)] to-[rgba(6,182,212,0.1)] backdrop-blur-xl border-[rgba(139,92,246,0.3)] p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2">AI Tavsiyasi</h3>
                    <p className="text-white/80 mb-4">
                      Yuklangan rasmga asoslanib, siz wireless quloqchinlarni qidiryapsiz. Eng yuqori o'xshashlik
                      ko'rsatkichiga ega mahsulot 94% mos keladi. Narx oralig'i: 450,000 - 1,200,000 so'm.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-[rgba(139,92,246,0.2)] text-[#8B5CF6] border-none">
                        Premium sifat
                      </Badge>
                      <Badge className="bg-[rgba(59,130,246,0.2)] text-[#3B82F6] border-none">
                        Wireless
                      </Badge>
                      <Badge className="bg-[rgba(6,182,212,0.2)] text-[#06B6D4] border-none">
                        Zamonaviy dizayn
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
