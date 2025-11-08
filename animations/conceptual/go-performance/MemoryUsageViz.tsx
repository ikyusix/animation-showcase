"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * MemoryUsageViz - Go Memory Usage Visualization
 * 
 * Visualizes memory allocation and garbage collection in Go.
 * Blocks represent allocated memory that gets freed during GC cycles.
 */
export default function MemoryUsageViz() {
  const [blocks, setBlocks] = useState<Array<{ id: number; allocated: boolean }>>([]);
  const [gcActive, setGcActive] = useState(false);

  useEffect(() => {
    // Simulate memory allocation
    const allocInterval = setInterval(() => {
      if (blocks.length < 20 && !gcActive) {
        setBlocks((prev) => [...prev, { id: Date.now(), allocated: true }]);
      }
    }, 400);

    // Simulate garbage collection
    const gcInterval = setInterval(() => {
      if (blocks.length > 12) {
        setGcActive(true);
        setTimeout(() => {
          setBlocks((prev) => prev.filter((_, i) => i % 3 !== 0));
          setGcActive(false);
        }, 1000);
      }
    }, 3000);

    return () => {
      clearInterval(allocInterval);
      clearInterval(gcInterval);
    };
  }, [blocks.length, gcActive]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] gap-6 p-8 bg-slate-900 text-white">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">Go Memory Management</h3>
        <p className="text-slate-400 text-sm max-w-md">
          Memory blocks are allocated dynamically. When heap grows, garbage collector (GC) 
          reclaims unused memory automatically.
        </p>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-500 rounded" />
          <span>Allocated</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded animate-pulse" />
          <span>GC Active</span>
        </div>
      </div>

      {gcActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-4 py-2 bg-red-500/20 border border-red-500 rounded-lg text-red-300 text-sm"
        >
          🔄 Garbage Collection Running...
        </motion.div>
      )}

      <div className="grid grid-cols-10 gap-2 w-full max-w-2xl">
        {blocks.map((block) => (
          <motion.div
            key={block.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              backgroundColor: gcActive ? "#ef4444" : "#10b981"
            }}
            exit={{ scale: 0, opacity: 0 }}
            className="w-12 h-12 rounded-lg shadow-lg"
            style={{
              backgroundColor: gcActive ? "#ef4444" : "#10b981",
            }}
          />
        ))}
      </div>

      <div className="text-sm text-slate-400">
        Memory Blocks: {blocks.length} / 20
      </div>
    </div>
  );
}
