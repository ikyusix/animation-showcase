"use client";

import { motion } from "framer-motion";

/**
 * LoadingSpinner Animation
 * 
 * Multiple loading spinner variations: dots, circle, pulse, and bars.
 * Use for async operations, data fetching, and loading states.
 */
export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-12 p-8">
      <h3 className="text-2xl font-semibold mb-4">Loading Spinners</h3>
      
      <div className="grid grid-cols-2 gap-12">
        {/* Rotating Circle */}
        <div className="flex flex-col items-center gap-4">
          <motion.div
            className="w-16 h-16 border-4 border-blue-200 border-t-blue-500 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-sm text-gray-600">Rotating Circle</p>
        </div>

        {/* Pulse Dots */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-4 h-4 bg-purple-500 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600">Pulse Dots</p>
        </div>

        {/* Bouncing Bars */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-1 h-16 items-end">
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                className="w-2 bg-emerald-500"
                animate={{ height: ["20px", "60px", "20px"] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600">Bouncing Bars</p>
        </div>

        {/* Orbit */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-16 h-16">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.3,
                }}
              >
                <div className="w-3 h-3 bg-pink-500 rounded-full absolute top-0 left-1/2 -translate-x-1/2" />
              </motion.div>
            ))}
          </div>
          <p className="text-sm text-gray-600">Orbit</p>
        </div>
      </div>
    </div>
  );
}
