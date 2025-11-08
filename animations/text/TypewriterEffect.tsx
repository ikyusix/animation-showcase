"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * TypewriterEffect Animation
 * 
 * Classic typewriter effect with cursor blink.
 * Perfect for hero sections, terminal simulations, or dynamic text reveals.
 */
export default function TypewriterEffect() {
  const text = "Hello, I'm a typewriter animation!";
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8 p-8">
      <h3 className="text-2xl font-semibold mb-4">Typewriter Effect</h3>
      
      <div className="text-2xl font-mono">
        {displayText}
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-0.5 h-6 bg-blue-500 ml-1"
        />
      </div>

      <button
        onClick={() => {
          setDisplayText("");
          setCurrentIndex(0);
        }}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition"
      >
        Replay
      </button>
    </div>
  );
}
