# Quick Start Guide

Get up and running with the Animation Showcase in under 5 minutes.

## 🚀 Installation

```bash
# Navigate to the project
cd animation-showcase

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Overview

```
animation-showcase/
├── animations/          # All animation components organized by category
│   ├── ui/             # UI animations (buttons, cards, modals)
│   ├── text/           # Text animations (typewriter, gradient)
│   ├── background/     # Background effects (particles, waves)
│   ├── data-viz/       # Data visualizations (charts, progress)
│   └── conceptual/     # Conceptual animations (Go performance)
├── components/         # Shared components (AnimationCard)
├── lib/               # Types and animation registry
└── app/               # Next.js app routes
```

## ✨ Using Animations

### 1. Browse the Gallery

Navigate to `http://localhost:3000` to see all available animations.

### 2. Copy and Use

Each animation is a standalone component. Example:

```tsx
import ButtonHover from "@/animations/ui/ButtonHover";

export default function MyComponent() {
  return <ButtonHover />;
}
```

### 3. Customize

All animations use Tailwind CSS. Modify classes directly:

```tsx
<motion.div className="bg-blue-500 hover:bg-blue-600">
  Custom Button
</motion.div>
```

## 🎯 Animation Categories

| Category | Count | Description |
|----------|-------|-------------|
| UI | 4 | Buttons, cards, modals, loaders |
| Text | 3 | Typewriter, gradient reveal, fade-in |
| Background | 3 | Particles, waves, gradients |
| Data Viz | 2 | Charts and progress indicators |
| Conceptual | 4 | Go performance visualizations |

## 🔥 Special Feature: Go Performance Animations

Visualize Go runtime concepts:
- **Memory Management**: GC cycles and allocation
- **CPU Usage**: Multi-core utilization
- **Concurrency**: Goroutines and channels
- **Scheduler**: GMP model visualization

Perfect for technical blogs and articles about Go!

## 🛠️ Development Commands

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Run production build
pnpm lint       # Run linter
```

## 📝 Adding Your Own Animation

1. **Create Component**
   ```bash
   touch animations/ui/MyAnimation.tsx
   ```

2. **Write Component**
   ```tsx
   "use client";
   import { motion } from "framer-motion";
   
   export default function MyAnimation() {
     return (
       <motion.div
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
       >
         My Animation
       </motion.div>
     );
   }
   ```

3. **Register in Library**
   
   Add to `lib/animations.tsx`:
   ```tsx
   import MyAnimation from "@/animations/ui/MyAnimation";
   
   // Add to appropriate category
   {
     id: "my-animation",
     name: "My Animation",
     description: "Description here",
     category: "ui",
     component: MyAnimation,
   }
   ```

4. **View in Gallery**
   
   Refresh the home page to see your animation!

## 🎨 Styling Tips

- Use Framer Motion's `animate` prop for state-based animations
- Use `whileHover` and `whileTap` for interactive feedback
- Combine with Tailwind for rapid styling
- Use `transition` to control animation timing

## 📚 Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## ⚡ Performance Tips

1. Use `initial={false}` to skip initial animations on mount
2. Avoid animating `height` and `width` (use `scale` instead)
3. Use `will-change: transform` for smooth animations
4. Test on mobile devices for performance

## 🚢 Deployment

Ready to deploy? Follow `DEPLOYMENT.md` for complete instructions.

Quick deploy to Vercel:
```bash
vercel
```

---

**Happy animating! 🎬**

Need help? Check the README.md for full documentation.
