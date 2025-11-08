"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Animation } from "@/lib/types";

interface AnimationCardProps {
  animation: Animation;
  categoryId: string;
}

export default function AnimationCard({ animation, categoryId }: AnimationCardProps) {
  return (
    <Link href={`/animation/${categoryId}/${animation.id}`}>
      <motion.div
        whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
        className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer h-full"
      >
        <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
          <div className="text-6xl">🎬</div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">{animation.name}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{animation.description}</p>
        </div>
      </motion.div>
    </Link>
  );
}
