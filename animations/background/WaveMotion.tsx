"use client";

import { motion } from "framer-motion";

/**
 * WaveMotion Animation
 * 
 * Layered SVG waves with staggered motion. Perfect for footer or section dividers.
 */
export default function WaveMotion() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[400px] bg-blue-500 overflow-hidden">
      <h3 className="text-2xl font-semibold mb-4 text-white z-10">Wave Motion</h3>
      
      <div className="absolute bottom-0 left-0 right-0">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 left-0 right-0"
            animate={{
              x: [0, -50, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          >
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="w-full"
              style={{ height: "120px" }}
            >
              <path
                d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
                fill={`rgba(255, 255, 255, ${0.1 + i * 0.05})`}
              />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
