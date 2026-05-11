import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface AIScannerProps {
  isScanning?: boolean;
}

export function AIScanner({ isScanning = false }: AIScannerProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isScanning) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isScanning]);

  if (!isScanning) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative">
        {/* Outer rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-40 h-40 rounded-full border-4 border-transparent border-t-[#8B5CF6] border-r-[#3B82F6]"
        />

        {/* Inner pulsing circle */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 m-auto w-32 h-32 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] blur-xl"
        />

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white text-center"
          >
            <div className="text-2xl font-bold mb-2">{progress}%</div>
            <div className="text-sm text-white/60">AI tahlil qilmoqda...</div>
          </motion.div>
        </div>

        {/* Scanning laser effect */}
        <motion.div
          animate={{ y: [0, 160, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent shadow-[0_0_20px_#06B6D4]"
        />
      </div>
    </div>
  );
}
