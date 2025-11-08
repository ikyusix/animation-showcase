"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * ConcurrencyViz - Go Concurrency Visualization
 * 
 * Visualizes goroutines (circles) communicating via channels.
 * Demonstrates concurrent execution and message passing in Go.
 */

interface Message {
  id: number;
  from: number;
  to: number;
  progress: number;
}

export default function ConcurrencyViz() {
  const [messages, setMessages] = useState<Message[]>([]);
  const goroutines = 5;

  useEffect(() => {
    const interval = setInterval(() => {
      const from = Math.floor(Math.random() * goroutines);
      let to = Math.floor(Math.random() * goroutines);
      while (to === from) {
        to = Math.floor(Math.random() * goroutines);
      }

      const newMessage: Message = {
        id: Date.now(),
        from,
        to,
        progress: 0,
      };

      setMessages((prev) => [...prev, newMessage]);

      // Remove message after animation
      setTimeout(() => {
        setMessages((prev) => prev.filter((m) => m.id !== newMessage.id));
      }, 1500);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const getPosition = (index: number) => {
    const angle = (index / goroutines) * 2 * Math.PI - Math.PI / 2;
    const radius = 120;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] gap-6 p-8 bg-slate-900 text-white">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">Go Concurrency</h3>
        <p className="text-slate-400 text-sm max-w-md">
          Goroutines (nodes) communicate via channels (arrows). 
          Lightweight threads enable massive concurrency with minimal overhead.
        </p>
      </div>

      <div className="relative w-96 h-96 flex items-center justify-center">
        {/* Center hub */}
        <div className="absolute w-12 h-12 bg-blue-500/20 rounded-full border-2 border-blue-500" />
        
        {/* Goroutines */}
        {Array.from({ length: goroutines }).map((_, i) => {
          const pos = getPosition(i);
          const isActive = messages.some((m) => m.from === i || m.to === i);
          
          return (
            <motion.div
              key={i}
              className="absolute w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-xl"
              style={{
                left: "50%",
                top: "50%",
                x: pos.x,
                y: pos.y,
              }}
              animate={{
                backgroundColor: isActive ? "#3b82f6" : "#6366f1",
                scale: isActive ? 1.1 : 1,
              }}
            >
              G{i + 1}
            </motion.div>
          );
        })}

        {/* Messages/Channels */}
        {messages.map((msg) => {
          const fromPos = getPosition(msg.from);
          const toPos = getPosition(msg.to);
          
          return (
            <motion.div
              key={msg.id}
              className="absolute w-3 h-3 bg-cyan-400 rounded-full shadow-lg"
              initial={{
                left: "50%",
                top: "50%",
                x: fromPos.x,
                y: fromPos.y,
              }}
              animate={{
                x: toPos.x,
                y: toPos.y,
              }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="absolute inset-0 bg-cyan-400 rounded-full"
                animate={{
                  scale: [1, 2, 1],
                  opacity: [1, 0, 1],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-indigo-500 rounded-full" />
          <span className="text-slate-400">Goroutine</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-cyan-400 rounded-full" />
          <span className="text-slate-400">Channel Message</span>
        </div>
      </div>
    </div>
  );
}
