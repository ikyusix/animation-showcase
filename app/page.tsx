import { animationCategories } from "@/lib/animations";
import AnimationCard from "@/components/AnimationCard";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <main className="container mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="text-purple-500" size={32} />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Animation Showcase
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A curated collection of reusable animations built with Next.js 15, Framer Motion, and Tailwind CSS.
            Perfect for blogs, articles, and modern web applications.
          </p>
        </div>

        {/* Categories */}
        {animationCategories.map((category) => (
          <section key={category.id} className="mb-16">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{category.name}</h2>
              <p className="text-gray-600">{category.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.animations.map((animation) => (
                <AnimationCard
                  key={animation.id}
                  animation={animation}
                  categoryId={category.id}
                />
              ))}
            </div>
          </section>
        ))}

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-24 border-t pt-8">
          <p>Built with Next.js 15, Framer Motion, Tailwind CSS, and ❤️</p>
          <p className="mt-2">Ready for deployment on Vercel</p>
        </footer>
      </main>
    </div>
  );
}
