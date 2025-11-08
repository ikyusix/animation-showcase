"use client";

import { motion } from "framer-motion";

/**
 * ParticleFlow Animation
 * 
 * Floating particles with random motion paths. Great for hero sections or decorative backgrounds.
 */
export default function ParticleFlow() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 8 + 4,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[400px] bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
      <h3 className="text-2xl font-semibold mb-4 text-white z-10">Particle Flow</h3>
      
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/30 backdrop-blur-sm"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
