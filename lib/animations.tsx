import { AnimationCategory } from "./types";

// UI Animations
import ButtonHover from "@/animations/ui/ButtonHover";
import CardFlip from "@/animations/ui/CardFlip";
import LoadingSpinner from "@/animations/ui/LoadingSpinner";
import ModalTransition from "@/animations/ui/ModalTransition";

// Text Animations
import TypewriterEffect from "@/animations/text/TypewriterEffect";
import GradientTextReveal from "@/animations/text/GradientTextReveal";
import FadeInText from "@/animations/text/FadeInText";

// Background Animations
import ParticleFlow from "@/animations/background/ParticleFlow";
import WaveMotion from "@/animations/background/WaveMotion";
import GradientShimmer from "@/animations/background/GradientShimmer";

// Data Visualization
import AnimatedBarChart from "@/animations/data-viz/AnimatedBarChart";
import ProgressIndicator from "@/animations/data-viz/ProgressIndicator";

// Go Performance Conceptual Animations
import MemoryUsageViz from "@/animations/conceptual/go-performance/MemoryUsageViz";
import CpuUsageViz from "@/animations/conceptual/go-performance/CpuUsageViz";
import ConcurrencyViz from "@/animations/conceptual/go-performance/ConcurrencyViz";
import SchedulerViz from "@/animations/conceptual/go-performance/SchedulerViz";

export const animationCategories: AnimationCategory[] = [
  {
    id: "ui",
    name: "UI Animations",
    description: "Interactive UI components with delightful animations",
    animations: [
      {
        id: "button-hover",
        name: "Button Hover",
        description: "Various button hover effects with scale, shadow, and color transitions",
        category: "ui",
        component: ButtonHover,
      },
      {
        id: "card-flip",
        name: "Card Flip",
        description: "3D card flip effect revealing hidden content",
        category: "ui",
        component: CardFlip,
      },
      {
        id: "loading-spinner",
        name: "Loading Spinner",
        description: "Multiple loading spinner variations for async operations",
        category: "ui",
        component: LoadingSpinner,
      },
      {
        id: "modal-transition",
        name: "Modal Transition",
        description: "Smooth modal entrance and exit with backdrop fade",
        category: "ui",
        component: ModalTransition,
      },
    ],
  },
  {
    id: "text",
    name: "Text Animations",
    description: "Dynamic text effects and typography animations",
    animations: [
      {
        id: "typewriter",
        name: "Typewriter Effect",
        description: "Classic typewriter animation with cursor blink",
        category: "text",
        component: TypewriterEffect,
      },
      {
        id: "gradient-text",
        name: "Gradient Text Reveal",
        description: "Animated gradient text with shimmer and character reveal",
        category: "text",
        component: GradientTextReveal,
      },
      {
        id: "fade-in-text",
        name: "Fade-in Text",
        description: "Simple fade and rise animation for text content",
        category: "text",
        component: FadeInText,
      },
    ],
  },
  {
    id: "background",
    name: "Background Animations",
    description: "Animated backgrounds and decorative elements",
    animations: [
      {
        id: "particle-flow",
        name: "Particle Flow",
        description: "Floating particles with random motion paths",
        category: "background",
        component: ParticleFlow,
      },
      {
        id: "wave-motion",
        name: "Wave Motion",
        description: "Layered SVG waves perfect for section dividers",
        category: "background",
        component: WaveMotion,
      },
      {
        id: "gradient-shimmer",
        name: "Gradient Shimmer",
        description: "Smooth color-shifting gradient background",
        category: "background",
        component: GradientShimmer,
      },
    ],
  },
  {
    id: "data-viz",
    name: "Data Visualization",
    description: "Animated charts and data presentation",
    animations: [
      {
        id: "bar-chart",
        name: "Animated Bar Chart",
        description: "Bar chart with smooth transitions and hover effects",
        category: "data-viz",
        component: AnimatedBarChart,
      },
      {
        id: "progress-indicator",
        name: "Progress Indicator",
        description: "Circular and linear progress bars with animations",
        category: "data-viz",
        component: ProgressIndicator,
      },
    ],
  },
  {
    id: "conceptual",
    name: "Go Performance Concepts",
    description: "Visual representations of Go runtime and performance",
    animations: [
      {
        id: "memory-usage",
        name: "Memory Management",
        description: "Visualizes memory allocation and garbage collection cycles",
        category: "conceptual",
        component: MemoryUsageViz,
      },
      {
        id: "cpu-usage",
        name: "CPU Usage",
        description: "Real-time CPU utilization across multiple cores",
        category: "conceptual",
        component: CpuUsageViz,
      },
      {
        id: "concurrency",
        name: "Concurrency",
        description: "Goroutines communicating via channels",
        category: "conceptual",
        component: ConcurrencyViz,
      },
      {
        id: "scheduler",
        name: "Scheduler (GMP Model)",
        description: "Go runtime scheduler with goroutines, threads, and processors",
        category: "conceptual",
        component: SchedulerViz,
      },
    ],
  },
];
