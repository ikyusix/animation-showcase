"use client";

import { motion } from "framer-motion";

/**
 * GradientShimmer Animation
 * 
 * Animated gradient background that shifts colors smoothly.
 * Great for modern landing pages and hero sections.
 */
export default function GradientShimmer() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[400px]"
      animate={{
        background: [
          "linear-gradient(45deg, #667eea 0%, #764ba2 100%)",
          "linear-gradient(45deg, #f093fb 0%, #f5576c 100%)",
          "linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)",
          "linear-gradient(45deg, #43e97b 0%, #38f9d7 100%)",
          "linear-gradient(45deg, #667eea 0%, #764ba2 100%)",
        ],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <h3 className="text-2xl font-semibold mb-4 text-white">Gradient Shimmer</h3>
      <p className="text-white/80">Smooth color transitions</p>
    </motion.div>
  );
}
