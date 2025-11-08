"use client";

import { motion } from "framer-motion";
import { useState } from "react";

/**
 * ProgressIndicator - Data Visualization
 * 
 * Circular and linear progress indicators with smooth animations.
 * Useful for loading states, completion tracking, and metrics.
 */
export default function ProgressIndicator() {
  const [progress, setProgress] = useState(65);

  const circleRadius = 60;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-12 p-8">
      <h3 className="text-2xl font-semibold mb-4">Progress Indicators</h3>

      <div className="flex gap-16">
        {/* Circular Progress */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="80"
                cy="80"
                r={circleRadius}
                stroke="#e5e7eb"
                strokeWidth="12"
                fill="none"
              />
              <motion.circle
                cx="80"
                cy="80"
                r={circleRadius}
                stroke="url(#gradient)"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
              {progress}%
            </div>
          </div>
          <p className="text-sm text-gray-600">Circular Progress</p>
        </div>

        {/* Linear Progress */}
        <div className="flex flex-col justify-center gap-4">
          <div className="w-64">
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div className="w-64">
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-emerald-500 rounded-full relative"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/30"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center">Linear Progress</p>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setProgress(Math.max(0, progress - 10))}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
        >
          -10%
        </button>
        <button
          onClick={() => setProgress(Math.min(100, progress + 10))}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          +10%
        </button>
      </div>
    </div>
  );
}
