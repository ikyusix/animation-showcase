"use client";

import { motion } from "framer-motion";

/**
 * FadeInText Animation
 * 
 * Simple text fade and rise animation for paragraphs or headings.
 */
export default function FadeInText() {
  const lines = [
    "Animations should enhance UX, not distract.",
    "Keep motion subtle and purposeful.",
    "Use timing and easing to convey hierarchy.",
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8 p-8">
      <h3 className="text-2xl font-semibold mb-4">Fade-in Text</h3>
      
      <div className="space-y-3 max-w-xl text-center text-gray-700">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: i * 0.15 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
