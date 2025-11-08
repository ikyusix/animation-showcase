# Animation Showcase

A curated collection of reusable animations built with **Next.js 15**, **Framer Motion**, and **Tailwind CSS 4**. Perfect for blogs, articles, and modern web applications.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

## 🎯 Purpose

This project serves as a **living animation library** — a collection of well-documented, reusable animation components that can be easily integrated into any blog, article, or web application. Each animation is:

- ✅ **Standalone** - Works independently without external dependencies
- ✅ **Well-documented** - Clear inline comments explaining usage
- ✅ **TypeScript-ready** - Fully typed for better DX
- ✅ **Customizable** - Built with Tailwind CSS for easy styling
- ✅ **Production-ready** - Optimized and tested

## 📂 Project Structure

```
animation-showcase/
├── animations/
│   ├── ui/                    # UI component animations
│   │   ├── ButtonHover.tsx
│   │   ├── CardFlip.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ModalTransition.tsx
│   ├── text/                  # Text animations
│   │   ├── TypewriterEffect.tsx
│   │   ├── GradientTextReveal.tsx
│   │   └── FadeInText.tsx
│   ├── background/            # Background animations
│   │   ├── ParticleFlow.tsx
│   │   ├── WaveMotion.tsx
│   │   └── GradientShimmer.tsx
│   ├── data-viz/              # Data visualizations
│   │   ├── AnimatedBarChart.tsx
│   │   └── ProgressIndicator.tsx
│   └── conceptual/
│       └── go-performance/    # Go performance concepts
│           ├── MemoryUsageViz.tsx
│           ├── CpuUsageViz.tsx
│           ├── ConcurrencyViz.tsx
│           └── SchedulerViz.tsx
├── components/                # Shared components
├── lib/                       # Utilities and types
└── app/                       # Next.js app router
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd animation-showcase

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the showcase.

## 📚 Animation Categories

### 1. **UI Animations**
Interactive UI components with delightful animations
- Button Hover Effects
- 3D Card Flip
- Loading Spinners (multiple variants)
- Modal Transitions

### 2. **Text Animations**
Dynamic text effects and typography animations
- Typewriter Effect
- Gradient Text Reveal with Shimmer
- Fade-in Text

### 3. **Background Animations**
Animated backgrounds and decorative elements
- Particle Flow
- Wave Motion (SVG)
- Gradient Shimmer

### 4. **Data Visualization**
Animated charts and data presentation
- Animated Bar Chart
- Progress Indicators (circular & linear)

### 5. **Go Performance Concepts** 🔥
Visual representations of Go runtime and performance
- **Memory Management** - Visualizes allocation and GC cycles
- **CPU Usage** - Multi-core utilization
- **Concurrency** - Goroutines communicating via channels
- **Scheduler** - GMP model visualization

## 🎨 Usage

Each animation is a standalone React component. To use one in your project:

```tsx
import ButtonHover from "@/animations/ui/ButtonHover";

export default function MyPage() {
  return (
    <div>
      <ButtonHover />
    </div>
  );
}
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Animation**: Framer Motion
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Language**: TypeScript
- **Analytics**: Vercel Analytics & Speed Insights
- **Deployment**: Vercel

## 📦 Scripts

```bash
# Development
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint
pnpm lint
```

## 🚢 Deployment

This project is ready for deployment on Vercel:

1. Push to GitHub
2. Import to Vercel
3. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 📝 Adding New Animations

1. Create component in appropriate category folder
2. Add to `lib/animations.tsx` registry
3. Document with inline comments
4. Test in development

## 🎯 Best Practices

- Keep animations subtle and purposeful
- Use appropriate easing functions
- Consider performance on lower-end devices
- Test animations on different screen sizes
- Document all props and use cases

## 📄 License

MIT

## 🙏 Acknowledgments

Built with ❤️ using:
- [Next.js](https://nextjs.org/)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

**Ready to animate? Start exploring the showcase!** 🎬
