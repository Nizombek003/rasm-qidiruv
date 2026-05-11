import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Heart, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  similarity?: number;
  category?: string;
}

export function ProductCard({ image, title, price, similarity, category }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden group cursor-pointer relative bg-[#111827] border-[rgba(139,92,246,0.2)] hover:border-[rgba(139,92,246,0.6)] hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
        {/* Similarity Badge */}
        {similarity && (
          <div className="absolute top-3 right-3 z-10">
            <Badge className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white border-none font-bold">
              {similarity}% o'xshash
            </Badge>
          </div>
        )}

        {/* Image Container */}
        <div className="relative h-64 overflow-hidden bg-[#1a2235]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center gap-3 p-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20"
            >
              <Heart className="w-5 h-5 text-white" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-full bg-[#8B5CF6] backdrop-blur-sm hover:bg-[#7C3AED] shadow-[0_0_20px_rgba(139,92,246,0.5)]"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          {category && (
            <div className="text-xs text-[#06B6D4] font-medium uppercase tracking-wide">
              {category}
            </div>
          )}
          <h3 className="font-semibold text-white line-clamp-2 group-hover:text-[#8B5CF6] transition-colors">
            {title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-white">{price}</span>
          </div>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] rounded-2xl blur-xl opacity-30" />
        </div>
      </Card>
    </motion.div>
  );
}
