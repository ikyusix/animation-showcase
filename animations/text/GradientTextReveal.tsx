"use client";

import { motion } from "framer-motion";

/**
 * GradientTextReveal Animation
 * 
 * Animated gradient text with shimmer effect and character-by-character reveal.
 * Great for headings, hero text, and attention-grabbing titles.
 */
export default function GradientTextReveal() {
  const text = "Stunning Gradient";
  const letters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8 p-8">
      <h3 className="text-2xl font-semibold mb-4">Gradient Text Reveal</h3>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="text-6xl font-bold"
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            variants={child}
            className="inline-block bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent"
            style={{
              backgroundSize: "200% auto",
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </motion.div>

      {/* Animated gradient shimmer */}
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        style={{
          backgroundSize: "200% auto",
        }}
      >
        Shimmer Effect
      </motion.div>
    </div>
  );
}
