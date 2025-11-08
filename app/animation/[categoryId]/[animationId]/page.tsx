"use client";

import { animationCategories } from "@/lib/animations";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Code } from "lucide-react";
import { useState } from "react";

export default function AnimationPage() {
  const params = useParams();
  const router = useRouter();
  const [showCode, setShowCode] = useState(false);

  const categoryId = params.categoryId as string;
  const animationId = params.animationId as string;

  const category = animationCategories.find((cat) => cat.id === categoryId);
  const animation = category?.animations.find((anim) => anim.id === animationId);

  if (!animation || !category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Animation not found</h1>
          <button
            onClick={() => router.push("/")}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const AnimationComponent = animation.component;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
            >
              <ArrowLeft size={20} />
              <span>Back to Gallery</span>
            </button>
            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
            >
              <Code size={18} />
              <span>{showCode ? "Hide" : "Show"} Code</span>
            </button>
          </div>
        </div>
      </header>

      {/* Animation Info */}
      <div className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-blue-600 font-medium mb-2">{category.name}</div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">{animation.name}</h1>
              <p className="text-lg text-gray-600 max-w-2xl">{animation.description}</p>
            </div>
          </div>
        </div>

        {/* Animation Display */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="border-b bg-gray-50 px-6 py-3">
            <h2 className="text-sm font-medium text-gray-700">Live Preview</h2>
          </div>
          <div className="p-8">
            <AnimationComponent />
          </div>
        </div>

        {/* Code Sample */}
        {showCode && (
          <div className="mt-8 bg-gray-900 rounded-xl shadow-sm overflow-hidden">
            <div className="border-b border-gray-700 bg-gray-800 px-6 py-3 flex items-center justify-between">
              <h2 className="text-sm font-medium text-gray-200">Component Code</h2>
              <span className="text-xs text-gray-400">TypeScript + Framer Motion</span>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="text-sm text-gray-300">
                <code>{`// Import this component from:
// @/animations/${categoryId}/${animation.name.replace(/\\s+/g, "")}

import ${animation.name.replace(/\\s+/g, "")} from "@/animations/${categoryId}/${animation.name.replace(/\\s+/g, "")}";

export default function MyPage() {
  return (
    <div>
      <${animation.name.replace(/\\s+/g, "")} />
    </div>
  );
}`}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Usage Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Usage Tips</h3>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>All animations are standalone React components</li>
            <li>Built with Framer Motion for smooth, performant animations</li>
            <li>Fully customizable via Tailwind CSS classes</li>
            <li>TypeScript-ready with proper type definitions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
