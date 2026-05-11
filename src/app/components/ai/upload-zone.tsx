import { motion } from "motion/react";
import { Upload, Camera, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

interface UploadZoneProps {
  onUpload?: (file: File) => void;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && onUpload) {
      onUpload(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpload) {
      onUpload(file);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-3xl p-12 transition-all duration-300 ${
        isDragging
          ? "border-[#8B5CF6] bg-[rgba(139,92,246,0.1)] shadow-[0_0_40px_rgba(139,92,246,0.3)]"
          : "border-[rgba(139,92,246,0.3)] bg-[#111827] hover:border-[rgba(139,92,246,0.6)]"
      }`}
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative flex flex-col items-center justify-center space-y-6">
        {/* Animated Icon */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: isDragging ? 180 : 0,
          }}
          transition={{
            y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 0.3 },
          }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] rounded-full blur-2xl opacity-50" />
          <div className="relative p-8 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]">
            <Upload className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Text */}
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-white">
            Rasmni bu yerga tashlang
          </h3>
          <p className="text-white/60">
            yoki faylni tanlash uchun bosing
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileInput}
            />
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white font-medium flex items-center gap-2 shadow-lg hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
            >
              <ImageIcon className="w-5 h-5" />
              Fayl tanlash
            </motion.div>
          </label>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-[#1a2235] border border-[rgba(139,92,246,0.3)] text-white font-medium flex items-center gap-2 hover:border-[rgba(139,92,246,0.6)]"
          >
            <Camera className="w-5 h-5" />
            Kamera
          </motion.button>
        </div>

        {/* Supported Formats */}
        <p className="text-sm text-white/40">
          PNG, JPG, WEBP - maksimal 10MB
        </p>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#8B5CF6] rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#8B5CF6] rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#8B5CF6] rounded-bl-lg" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#8B5CF6] rounded-br-lg" />
    </motion.div>
  );
}
