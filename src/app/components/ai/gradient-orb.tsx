import { motion } from "motion/react";

interface GradientOrbProps {
  color1?: string;
  color2?: string;
  size?: number;
  delay?: number;
  duration?: number;
}

export function GradientOrb({
  color1 = "#8B5CF6",
  color2 = "#06B6D4",
  size = 400,
  delay = 0,
  duration = 20,
}: GradientOrbProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.2, 1],
        x: [0, 100, 0],
        y: [0, -50, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color1} 0%, ${color2} 50%, transparent 70%)`,
      }}
    />
  );
}
