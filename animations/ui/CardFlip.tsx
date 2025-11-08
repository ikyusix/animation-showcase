"use client";

import { motion } from "framer-motion";
import { useState } from "react";

/**
 * CardFlip Animation
 * 
 * 3D card flip effect on click. Shows front and back faces with perspective transformation.
 * Useful for revealing content, testimonials, or interactive game cards.
 */
export default function CardFlip() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8 p-8">
      <h3 className="text-2xl font-semibold mb-4">Card Flip</h3>
      
      <div className="perspective-1000" style={{ perspective: "1000px" }}>
        <motion.div
          className="relative w-64 h-80 cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-xl font-semibold shadow-xl"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="text-center">
              <p className="text-3xl mb-2">🎴</p>
              <p>Click to Flip</p>
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 w-full h-full bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center text-white text-xl font-semibold shadow-xl"
            style={{ 
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)"
            }}
          >
            <div className="text-center p-6">
              <p className="text-3xl mb-2">✨</p>
              <p className="text-sm">Hidden Content Revealed!</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
