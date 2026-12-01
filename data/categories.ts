export type Category = {
  slug: string;
  label: string;
  icon: string;
  isNew?: boolean;
  description?: string;
};

export const categories: Category[] = [
  { slug: "ai-tools", label: "AI Tools", icon: "Sparkles", isNew: true, description: "AI-powered tools for design, prompts, and video creation" },
  { slug: "effects", label: "Effects", icon: "Wand2", isNew: true, description: "Web motion, shaders, ASCII, and visual effects" },
  { slug: "motion", label: "Motion & Animation", icon: "Video", description: "Motion canvas, animation presets, and interactive motion" },
  { slug: "fonts", label: "Fonts & Typography", icon: "Type", description: "Free typefaces, font finders, and font editing tools" },
  { slug: "ui-tools", label: "UI / UX", icon: "Layout", description: "Interface design tools, portfolio builders, and visual editors" },
  { slug: "coding", label: "Coding & Components", icon: "Code", isNew: true, description: "React components, Tailwind builders, and shadcn themes" },
  { slug: "inspiration", label: "Inspirations", icon: "Compass", description: "Hero section galleries, rebrands, design logs, and studio work" },
  { slug: "nice-finds", label: "Nice Finds", icon: "Sparkle", description: "Handpicked gems, unique web creations, and cool utilities" },
  { slug: "figma", label: "Figma", icon: "Figma", description: "UI kits, Figma plugins, animations, and vector tools" },
  { slug: "backgrounds", label: "Backgrounds", icon: "Layers", description: "Mesh gradients, light backgrounds, and pattern generators" },
  { slug: "mockups", label: "Mockups", icon: "Smartphone", description: "3D mockups, animated device frames, and packaging design" },
  { slug: "color", label: "Color & Palettes", icon: "Palette", description: "Color palette generators, CSS colors, and shade samplers" },
  { slug: "learning", label: "Learn Design", icon: "BookOpen", description: "UX ebooks, podcasts, dark patterns, and design guides" },
  { slug: "builders", label: "Web & App Builders", icon: "Globe", isNew: true, description: "No-code website builders, app creators, and landing pages" },
  { slug: "illustrations", label: "Illustrations", icon: "Image", description: "Vector illustrations, handcraft symbols, and robot generators" },
  { slug: "images-video", label: "Images & Video", icon: "Film", description: "Curated imagery, product launch videos, and stock media" },
  { slug: "icons", label: "Icons", icon: "Grid", description: "Vector icon sets, expressive iconography, and icon systems" },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
