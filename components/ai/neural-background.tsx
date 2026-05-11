"use client";

import { motion } from "framer-motion";

export function NeuralBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.22),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(6,182,212,0.16),transparent_28%),radial-gradient(circle_at_50%_90%,rgba(59,130,246,0.14),transparent_32%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_86%)]" />
      {[0, 1, 2, 3].map((item) => (
        <motion.div
          key={item}
          animate={{ y: [0, -28, 0], opacity: [0.18, 0.45, 0.18] }}
          transition={{ duration: 5 + item, repeat: Infinity, delay: item * 0.6 }}
          className="absolute h-48 w-48 rounded-full blur-3xl"
          style={{
            left: `${12 + item * 22}%`,
            top: `${18 + (item % 2) * 42}%`,
            background: item % 2 ? "rgba(6,182,212,0.18)" : "rgba(139,92,246,0.2)"
          }}
        />
      ))}
    </div>
  );
}
