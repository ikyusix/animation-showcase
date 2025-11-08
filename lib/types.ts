export interface Animation {
  id: string;
  name: string;
  description: string;
  category: "ui" | "text" | "background" | "data-viz" | "conceptual";
  component: React.ComponentType;
  thumbnail?: string;
}

export interface AnimationCategory {
  id: string;
  name: string;
  description: string;
  animations: Animation[];
}
