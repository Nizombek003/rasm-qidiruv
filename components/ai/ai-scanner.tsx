"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

type AIScannerProps = {
  isScanning: boolean;
  progress: number;
};

export function AIScanner({ isScanning, progress }: AIScannerProps) {
  if (!isScanning) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-6 backdrop-blur-md">
      <div className="relative flex h-72 w-72 items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-4 border-transparent border-r-[#06B6D4] border-t-[#8B5CF6]"
        />
        <motion.div
          animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute h-48 w-48 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] blur-2xl"
        />
        <motion.div
          animate={{ y: [-74, 74, -74] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          className="absolute h-1 w-56 bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent shadow-[0_0_24px_#06B6D4]"
        />
        <div className="relative text-center">
          <Sparkles className="mx-auto mb-4 h-8 w-8 text-[#06B6D4]" />
          <div className="text-4xl font-bold">{progress}%</div>
          <div className="mt-2 text-sm text-white/70">AI tahlil qilmoqda</div>
        </div>
      </div>
    </div>
  );
}
