import { motion } from "motion/react";

export function AIGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
      {/* Horizontal lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`h-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.1,
          }}
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent"
          style={{ top: `${i * 5}%` }}
        />
      ))}

      {/* Vertical lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`v-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.1,
          }}
          className="absolute w-px h-full bg-gradient-to-b from-transparent via-[#06B6D4] to-transparent"
          style={{ left: `${i * 5}%` }}
        />
      ))}

      {/* Pulsing dots at intersections */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
          className="absolute w-1 h-1 rounded-full bg-[#8B5CF6]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
