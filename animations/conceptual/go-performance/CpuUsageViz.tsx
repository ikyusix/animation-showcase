"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * CpuUsageViz - Go CPU Usage Visualization
 * 
 * Visualizes CPU load with pulsating waves that intensify under simulated load.
 * Represents processing intensity across multiple CPU cores.
 */
export default function CpuUsageViz() {
  const [cpuLoad, setCpuLoad] = useState(40);
  const cores = 4;

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate fluctuating CPU load
      setCpuLoad((prev) => {
        const change = Math.random() * 30 - 15;
        return Math.max(20, Math.min(95, prev + change));
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const getIntensityColor = (load: number) => {
    if (load < 40) return "#10b981";
    if (load < 70) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] gap-6 p-8 bg-slate-900 text-white">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">Go CPU Usage</h3>
        <p className="text-slate-400 text-sm max-w-md">
          Real-time CPU utilization across cores. Go's runtime efficiently distributes 
          goroutines across available CPU cores.
        </p>
      </div>

      <div className="text-center">
        <div className="text-5xl font-bold mb-2" style={{ color: getIntensityColor(cpuLoad) }}>
          {cpuLoad.toFixed(0)}%
        </div>
        <p className="text-sm text-slate-400">CPU Load</p>
      </div>

      <div className="flex gap-6">
        {Array.from({ length: cores }).map((_, i) => {
          const coreLoad = cpuLoad + (Math.random() * 20 - 10);
          return (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className="relative w-16 h-32 bg-slate-800 rounded-lg overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 right-0"
                  animate={{
                    height: `${coreLoad}%`,
                    backgroundColor: getIntensityColor(coreLoad),
                  }}
                  transition={{ duration: 0.5 }}
                />
                
                {/* Pulsating waves */}
                {[0, 1, 2].map((wave) => (
                  <motion.div
                    key={wave}
                    className="absolute inset-x-0 h-1"
                    animate={{
                      y: ["100%", "-100%"],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: wave * 0.3,
                      ease: "linear",
                    }}
                    style={{
                      background: `linear-gradient(to top, transparent, ${getIntensityColor(coreLoad)}, transparent)`,
                    }}
                  />
                ))}
              </div>
              <span className="text-xs text-slate-400">Core {i + 1}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-500 rounded" />
          <span className="text-slate-400">Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-500 rounded" />
          <span className="text-slate-400">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded" />
          <span className="text-slate-400">High</span>
        </div>
      </div>
    </div>
  );
}
