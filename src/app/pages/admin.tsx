import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { NeuralBackground } from "../components/ai/neural-background";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  Search,
  TrendingUp,
  Database,
  Activity,
  Upload,
  Settings,
  Download,
  Sparkles,
  Clock,
  Eye,
  Target,
} from "lucide-react";

export function AdminPage() {
  const stats = [
    {
      icon: <Users className="w-6 h-6" />,
      label: "Foydalanuvchilar",
      value: "1.2M",
      change: "+12.5%",
      color: "from-[#8B5CF6] to-[#3B82F6]",
    },
    {
      icon: <Search className="w-6 h-6" />,
      label: "Qidiruvlar",
      value: "45.8M",
      change: "+24.3%",
      color: "from-[#3B82F6] to-[#06B6D4]",
    },
    {
      icon: <Database className="w-6 h-6" />,
      label: "Mahsulotlar",
      value: "10.5M",
      change: "+8.7%",
      color: "from-[#06B6D4] to-[#10B981]",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      label: "Aniqlik",
      value: "94.2%",
      change: "+2.1%",
      color: "from-[#10B981] to-[#8B5CF6]",
    },
  ];

  const searchData = [
    { month: "Yan", searches: 3200, accuracy: 89 },
    { month: "Fev", searches: 3800, accuracy: 91 },
    { month: "Mar", searches: 4200, accuracy: 92 },
    { month: "Apr", searches: 4600, accuracy: 93 },
    { month: "May", searches: 5100, accuracy: 94 },
    { month: "Iyun", searches: 5800, accuracy: 94 },
  ];

  const categoryData = [
    { name: "Elektronika", value: 35, color: "#8B5CF6" },
    { name: "Kiyim", value: 25, color: "#3B82F6" },
    { name: "Uy-ro'zg'or", value: 20, color: "#06B6D4" },
    { name: "Sport", value: 12, color: "#10B981" },
    { name: "Boshqa", value: 8, color: "#F59E0B" },
  ];

  const recentSearches = [
    { query: "Wireless quloqchin", time: "2 daqiqa oldin", results: 124, accuracy: 96 },
    { query: "Smartfon", time: "5 daqiqa oldin", results: 89, accuracy: 94 },
    { query: "Noutbuk", time: "8 daqiqa oldin", results: 234, accuracy: 95 },
    { query: "Smart soat", time: "12 daqiqa oldin", results: 67, accuracy: 93 },
    { query: "Kamera", time: "15 daqiqa oldin", results: 156, accuracy: 92 },
  ];

  return (
    <div className="min-h-screen bg-[#0B1020] text-white p-6">
      <NeuralBackground />

      <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                VisionFind AI Admin
              </h1>
            </div>
            <p className="text-white/60">AI model monitoring va statistika</p>
          </div>

          <div className="flex items-center gap-3">
            <Badge className="bg-[rgba(16,185,129,0.2)] text-[#10B981] border-[rgba(16,185,129,0.3)] px-4 py-2">
              <Activity className="w-4 h-4 mr-2" />
              AI Model Faol
            </Badge>
            <Button variant="outline" className="border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)]">
              <Download className="w-4 h-4" />
              Eksport
            </Button>
            <Button className="bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]">
              <Settings className="w-4 h-4" />
              Sozlamalar
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] hover:border-[rgba(139,92,246,0.6)] p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    {stat.icon}
                  </div>
                  <Badge className="bg-[rgba(16,185,129,0.2)] text-[#10B981] border-none">
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Search Trends */}
          <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1">Qidiruv tendensiyalari</h3>
                <p className="text-sm text-white/60">Oxirgi 6 oy</p>
              </div>
              <Target className="w-5 h-5 text-[#8B5CF6]" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={searchData}>
                <defs>
                  <linearGradient id="searchGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
                <XAxis dataKey="month" stroke="#fff" opacity={0.6} />
                <YAxis stroke="#fff" opacity={0.6} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111827",
                    border: "1px solid rgba(139,92,246,0.3)",
                    borderRadius: "12px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="searches"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  fill="url(#searchGradient)"
                  name="Qidiruvlar (ming)"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Category Distribution */}
          <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1">Kategoriya taqsimoti</h3>
                <p className="text-sm text-white/60">Qidiruv bo'yicha</p>
              </div>
              <Eye className="w-5 h-5 text-[#06B6D4]" />
            </div>
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="50%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {categoryData.map((cat, i) => (
                  <div key={i} className="flex items-center justify-between gap-8">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-sm text-white/80">{cat.name}</span>
                    </div>
                    <span className="font-bold">{cat.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* AI Model Performance */}
        <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold mb-1">AI Model ishlashi</h3>
              <p className="text-sm text-white/60">Aniqlik va tezlik ko'rsatkichlari</p>
            </div>
            <Activity className="w-5 h-5 text-[#10B981]" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={searchData}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
              <XAxis dataKey="month" stroke="#fff" opacity={0.6} />
              <YAxis stroke="#fff" opacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111827",
                  border: "1px solid rgba(139,92,246,0.3)",
                  borderRadius: "12px",
                }}
              />
              <Legend />
              <Bar dataKey="accuracy" fill="url(#barGradient)" name="Aniqlik (%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Searches */}
        <Card className="bg-[rgba(17,24,39,0.7)] backdrop-blur-xl border-[rgba(139,92,246,0.2)] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold mb-1">Jonli qidiruvlar</h3>
              <p className="text-sm text-white/60">Real-time monitoring</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-sm text-[#10B981]">Jonli</span>
            </div>
          </div>

          <div className="space-y-3">
            {recentSearches.map((search, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-[rgba(139,92,246,0.05)] border border-[rgba(139,92,246,0.1)] hover:border-[rgba(139,92,246,0.3)] transition-all"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Search className="w-4 h-4 text-[#8B5CF6]" />
                    <span className="font-medium">{search.query}</span>
                    <Badge className="bg-[rgba(139,92,246,0.2)] text-[#8B5CF6] border-none text-xs">
                      {search.results} natija
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/60">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {search.time}
                    </span>
                    <span>Aniqlik: {search.accuracy}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-[rgba(139,92,246,0.2)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"
                      style={{ width: `${search.accuracy}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-[#8B5CF6] min-w-[3rem] text-right">
                    {search.accuracy}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-[rgba(139,92,246,0.1)] to-[rgba(59,130,246,0.1)] backdrop-blur-xl border-[rgba(139,92,246,0.3)] p-6 hover:border-[rgba(139,92,246,0.6)] transition-all cursor-pointer">
            <Upload className="w-8 h-8 text-[#8B5CF6] mb-4" />
            <h3 className="text-lg font-bold mb-2">Dataset yuklash</h3>
            <p className="text-sm text-white/70 mb-4">
              Yangi mahsulotlar bazasini yuklash va AI modelni yangilash
            </p>
            <Button className="w-full bg-[rgba(139,92,246,0.2)] border border-[rgba(139,92,246,0.3)] hover:bg-[rgba(139,92,246,0.3)]">
              Yuklash
            </Button>
          </Card>

          <Card className="bg-gradient-to-br from-[rgba(59,130,246,0.1)] to-[rgba(6,182,212,0.1)] backdrop-blur-xl border-[rgba(59,130,246,0.3)] p-6 hover:border-[rgba(59,130,246,0.6)] transition-all cursor-pointer">
            <Activity className="w-8 h-8 text-[#3B82F6] mb-4" />
            <h3 className="text-lg font-bold mb-2">Model training</h3>
            <p className="text-sm text-white/70 mb-4">
              AI modelni yangi data bilan qayta o'rgatish
            </p>
            <Button className="w-full bg-[rgba(59,130,246,0.2)] border border-[rgba(59,130,246,0.3)] hover:bg-[rgba(59,130,246,0.3)]">
              Boshlash
            </Button>
          </Card>

          <Card className="bg-gradient-to-br from-[rgba(6,182,212,0.1)] to-[rgba(16,185,129,0.1)] backdrop-blur-xl border-[rgba(6,182,212,0.3)] p-6 hover:border-[rgba(6,182,212,0.6)] transition-all cursor-pointer">
            <Settings className="w-8 h-8 text-[#06B6D4] mb-4" />
            <h3 className="text-lg font-bold mb-2">Sozlamalar</h3>
            <p className="text-sm text-white/70 mb-4">
              AI model parametrlarini sozlash va optimizatsiya
            </p>
            <Button className="w-full bg-[rgba(6,182,212,0.2)] border border-[rgba(6,182,212,0.3)] hover:bg-[rgba(6,182,212,0.3)]">
              Sozlash
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
