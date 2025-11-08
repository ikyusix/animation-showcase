"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * SchedulerViz - Go Scheduler Visualization
 * 
 * Visualizes the Go runtime scheduler (GMP model).
 * Shows how goroutines (G) are scheduled onto OS threads (M) via processors (P).
 */

interface Goroutine {
  id: number;
  processor: number;
  state: "running" | "waiting" | "queued";
}

export default function SchedulerViz() {
  const [goroutines, setGoroutines] = useState<Goroutine[]>([]);
  const processors = 4; // P (logical processors)

  useEffect(() => {
    // Initialize goroutines
    const initial: Goroutine[] = Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      processor: i % processors,
      state: i < processors ? "running" : "queued",
    }));
    setGoroutines(initial);

    // Simulate scheduling
    const interval = setInterval(() => {
      setGoroutines((prev) => {
        const updated = [...prev];
        
        // Randomly complete a running task and schedule a waiting one
        const runningIndex = updated.findIndex((g) => g.state === "running");
        const queuedIndex = updated.findIndex((g) => g.state === "queued");
        
        if (runningIndex !== -1 && Math.random() > 0.5) {
          updated[runningIndex].state = "waiting";
          
          if (queuedIndex !== -1) {
            updated[queuedIndex].state = "running";
            updated[queuedIndex].processor = updated[runningIndex].processor;
          }
        }
        
        return updated;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStateColor = (state: string) => {
    switch (state) {
      case "running":
        return "#10b981";
      case "queued":
        return "#f59e0b";
      case "waiting":
        return "#6b7280";
      default:
        return "#6b7280";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] gap-6 p-8 bg-slate-900 text-white">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">Go Scheduler (GMP Model)</h3>
        <p className="text-slate-400 text-sm max-w-md">
          Goroutines (G) are scheduled onto OS threads (M) via logical processors (P). 
          The scheduler multiplexes goroutines efficiently across available cores.
        </p>
      </div>

      {/* Processors (P) */}
      <div className="grid grid-cols-4 gap-6 w-full max-w-3xl">
        {Array.from({ length: processors }).map((_, pIndex) => {
          const assignedGoroutines = goroutines.filter(
            (g) => g.processor === pIndex && g.state === "running"
          );

          return (
            <div key={pIndex} className="flex flex-col items-center gap-3">
              <div className="text-sm text-slate-400">P{pIndex + 1}</div>
              
              {/* OS Thread */}
              <div className="w-full h-32 bg-slate-800 rounded-lg border-2 border-blue-500 flex flex-col items-center justify-center gap-2 p-2">
                <div className="text-xs text-blue-400 font-mono">M{pIndex + 1}</div>
                
                {assignedGoroutines.length > 0 ? (
                  assignedGoroutines.map((g) => (
                    <motion.div
                      key={g.id}
                      layoutId={`goroutine-${g.id}`}
                      className="w-12 h-12 rounded-lg flex items-center justify-center text-xs font-bold shadow-lg"
                      style={{ backgroundColor: getStateColor(g.state) }}
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                      }}
                    >
                      G{g.id}
                    </motion.div>
                  ))
                ) : (
                  <div className="text-xs text-slate-500">Idle</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Run Queue */}
      <div className="w-full max-w-3xl">
        <div className="text-sm text-slate-400 mb-2 text-center">Global Run Queue</div>
        <div className="flex flex-wrap gap-2 justify-center p-4 bg-slate-800 rounded-lg border border-slate-700 min-h-20">
          {goroutines
            .filter((g) => g.state === "queued" || g.state === "waiting")
            .map((g) => (
              <motion.div
                key={g.id}
                layoutId={`goroutine-${g.id}`}
                className="w-12 h-12 rounded-lg flex items-center justify-center text-xs font-bold shadow-lg"
                style={{ backgroundColor: getStateColor(g.state) }}
              >
                G{g.id}
              </motion.div>
            ))}
        </div>
      </div>

      <div className="flex items-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-500 rounded" />
          <span className="text-slate-400">Running</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-500 rounded" />
          <span className="text-slate-400">Queued</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-500 rounded" />
          <span className="text-slate-400">Waiting</span>
        </div>
      </div>
    </div>
  );
}
