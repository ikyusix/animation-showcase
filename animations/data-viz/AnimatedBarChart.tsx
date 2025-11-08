"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * AnimatedBarChart - Data Visualization
 * 
 * Animated bar chart with smooth transitions and hover effects.
 * Perfect for dashboards and data presentation.
 */
export default function AnimatedBarChart() {
  const [data, setData] = useState([
    { label: "Jan", value: 45 },
    { label: "Feb", value: 62 },
    { label: "Mar", value: 38 },
    { label: "Apr", value: 75 },
    { label: "May", value: 58 },
    { label: "Jun", value: 82 },
  ]);

  const maxValue = Math.max(...data.map((d) => d.value));

  const refreshData = () => {
    setData((prev) =>
      prev.map((item) => ({
        ...item,
        value: Math.floor(Math.random() * 90) + 10,
      }))
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8 p-8">
      <h3 className="text-2xl font-semibold mb-4">Animated Bar Chart</h3>

      <div className="flex items-end gap-4 h-64">
        {data.map((item, i) => (
          <div key={item.label} className="flex flex-col items-center gap-2">
            <motion.div
              className="relative w-16 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg cursor-pointer"
              initial={{ height: 0 }}
              animate={{ height: `${(item.value / maxValue) * 100}%` }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, opacity: 0.8 }}
            >
              <motion.div
                className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 pointer-events-none"
                whileHover={{ opacity: 1 }}
              >
                {item.value}
              </motion.div>
            </motion.div>
            <span className="text-sm text-gray-600">{item.label}</span>
          </div>
        ))}
      </div>

      <button
        onClick={refreshData}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Refresh Data
      </button>
    </div>
  );
}
