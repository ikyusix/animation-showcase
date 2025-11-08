"use client";

import { motion } from "framer-motion";

/**
 * ButtonHover Animation
 * 
 * Demonstrates various button hover effects with scale, shadow, and color transitions.
 * Perfect for CTA buttons, interactive elements, and navigation.
 */
export default function ButtonHover() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8 p-8">
      <h3 className="text-2xl font-semibold mb-4">Button Hover Effects</h3>
      
      <div className="flex flex-wrap gap-6 justify-center">
        {/* Scale & Shadow */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium"
        >
          Scale & Shadow
        </motion.button>

        {/* Gradient Shift */}
        <motion.button
          whileHover={{ 
            backgroundImage: "linear-gradient(to right, #ec4899, #8b5cf6)",
          }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg font-medium"
        >
          Gradient Shift
        </motion.button>

        {/* Border Glow */}
        <motion.button
          whileHover={{ 
            boxShadow: "0 0 20px rgba(34, 211, 238, 0.8)",
            borderColor: "rgba(34, 211, 238, 1)"
          }}
          className="px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-500 rounded-lg font-medium"
        >
          Border Glow
        </motion.button>

        {/* Rotate & Lift */}
        <motion.button
          whileHover={{ 
            y: -5,
            rotate: 2,
            boxShadow: "0 15px 30px rgba(0,0,0,0.15)"
          }}
          whileTap={{ scale: 0.95, rotate: 0 }}
          className="px-6 py-3 bg-emerald-500 text-white rounded-lg font-medium"
        >
          Rotate & Lift
        </motion.button>
      </div>
    </div>
  );
}
