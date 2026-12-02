import { NextResponse } from "next/server";
import { initialResources, Resource } from "@/data/resources";

export const dynamic = "force-dynamic";

// Multi-source live feed endpoints covering top product, AI, and design platforms
const FEED_SOURCES = [
  { name: "Product Hunt", url: "https://www.producthunt.com/feed" },
  { name: "Hacker News Design/AI", url: "https://hnrss.org/show?q=design+OR+figma+OR+css+OR+ui+OR+font+OR+ai" },
  { name: "DevHunt", url: "https://devhunt.org/rss.xml" },
  { name: "Uneed", url: "https://www.uneed.best/rss.xml" },
  { name: "BetaList", url: "https://betalist.com/rss" },
  { name: "Peerlist Launchpad", url: "https://peerlist.io/rss/projects" },
  { name: "Google AI Blog", url: "https://blog.google/technology/ai/rss/" },
  { name: "Hugging Face Blog", url: "https://huggingface.co/blog/feed.xml" },
  { name: "arXiv AI Research", url: "https://rss.arxiv.org/rss/cs.AI" },
  { name: "arXiv Computer Vision", url: "https://rss.arxiv.org/rss/cs.CV" },
  { name: "OpenAlternative", url: "https://openalternative.co/rss.xml" },
  { name: "Lobsters", url: "https://lobste.rs/rss" },
];

// Enhanced category classifier mapping keywords to all 17 categories in categories.ts
function classifyCategory(title: string, desc: string, sourceName: string): string {
  const text = `${title} ${desc} ${sourceName}`.toLowerCase();

  // AI & Machine Learning
  if (
    text.includes("ai") ||
    text.includes("gpt") ||
    text.includes("prompt") ||
    text.includes("llm") ||
    text.includes("hugging face") ||
    text.includes("deepmind") ||
    text.includes("neural") ||
    text.includes("diffusion") ||
    text.includes("futurepedia") ||
    text.includes("toolify") ||
    text.includes("arxiv")
  ) {
    return "ai-tools";
  }

  // Motion & Animation
  if (
    text.includes("motion") ||
    text.includes("animat") ||
    text.includes("video") ||
    text.includes("lottie") ||
    text.includes("rive") ||
    text.includes("framer motion")
  ) {
    return "motion";
  }

  // Web Effects & Shaders
  if (
    text.includes("effect") ||
    text.includes("shader") ||
    text.includes("canvas") ||
    text.includes("webgl") ||
    text.includes("three.js") ||
    text.includes("gsap") ||
    text.includes("glsl")
  ) {
    return "effects";
  }

  // Fonts & Typography
  if (
    text.includes("font") ||
    text.includes("type") ||
    text.includes("typography") ||
    text.includes("lettering") ||
    text.includes("google fonts") ||
    text.includes("typeface")
  ) {
    return "fonts";
  }

  // Figma & Plugins
  if (
    text.includes("figma") ||
    text.includes("figjam") ||
    text.includes("figma plugin") ||
    text.includes("figma community")
  ) {
    return "figma";
  }

  // Coding & Components
  if (
    text.includes("code") ||
    text.includes("react") ||
    text.includes("tailwind") ||
    text.includes("component") ||
    text.includes("github") ||
    text.includes("shadcn") ||
    text.includes("vue") ||
    text.includes("svelte")
  ) {
    return "coding";
  }

  // 3D & Mockups
  if (
    text.includes("mockup") ||
    text.includes("3d") ||
    text.includes("render") ||
    text.includes("spline") ||
    text.includes("device frame")
  ) {
    return "mockups";
  }

  // Color & Palettes
  if (
    text.includes("color") ||
    text.includes("palette") ||
    text.includes("gradient") ||
    text.includes("contrast") ||
    text.includes("shade")
  ) {
    return "color";
  }

  // Icons
  if (
    text.includes("icon") ||
    text.includes("svg") ||
    text.includes("iconify") ||
    text.includes("symbol") ||
    text.includes("fontawesome")
  ) {
    return "icons";
  }

  // Backgrounds & Patterns
  if (text.includes("background") || text.includes("pattern") || text.includes("mesh")) {
    return "backgrounds";
  }

  // Illustrations
  if (
    text.includes("illustration") ||
    text.includes("draw") ||
    text.includes("doodle") ||
    text.includes("vector art")
  ) {
    return "illustrations";
  }

  // Web & App Builders
  if (
    text.includes("builder") ||
    text.includes("no-code") ||
    text.includes("webflow") ||
    text.includes("framer marketplace") ||
    text.includes("landing page")
  ) {
    return "builders";
  }

  // Inspiration
  if (
    text.includes("inspiration") ||
    text.includes("gallery") ||
    text.includes("showcase") ||
    text.includes("dribbble") ||
    text.includes("awwwards")
  ) {
    return "inspiration";
  }

  // Learn Design
  if (
    text.includes("learn") ||
    text.includes("ebook") ||
    text.includes("course") ||
    text.includes("tutorial") ||
    text.includes("guide") ||
    text.includes("podcast")
  ) {
    return "learning";
  }

  // Images & Video
  if (
    text.includes("photo") ||
    text.includes("stock") ||
    text.includes("unsplash") ||
    text.includes("footage")
  ) {
    return "images-video";
  }

  // UI / UX Tools
  if (text.includes("ui") || text.includes("ux") || text.includes("interface") || text.includes("design system")) {
    return "ui-tools";
  }

  return "nice-finds";
}

// Universal parser handling both RSS (<item>) and Atom (<entry>) formats
function parseFeedItems(xmlText: string, sourceName: string): Resource[] {
  const items: Resource[] = [];

  // Parse RSS <item> tags
  const rssMatches = xmlText.match(/<item>[\s\S]*?<\/item>/gi) || [];
  // Parse Atom <entry> tags
  const atomMatches = xmlText.match(/<entry>[\s\S]*?<\/entry>/gi) || [];

  const rawMatches = [...rssMatches, ...atomMatches].slice(0, 12);

  for (const itemXml of rawMatches) {
    const titleMatch = itemXml.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i);

    // Extract link from RSS <link>text</link> or Atom <link href="..."/>
    let rawLink = "";
    const rssLinkMatch = itemXml.match(/<link>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/i);
    const atomLinkMatch = itemXml.match(/<link[^>]+href=["']([^"']+)["']/i);

    if (rssLinkMatch) {
      rawLink = rssLinkMatch[1].trim();
    } else if (atomLinkMatch) {
      rawLink = atomLinkMatch[1].trim();
    }

    const descMatch =
      itemXml.match(/<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/i) ||
      itemXml.match(/<summary>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/summary>/i) ||
      itemXml.match(/<content>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/content>/i);

    if (titleMatch && rawLink) {
      const rawTitle = titleMatch[1].replace(/<[^>]+>/g, "").trim();
      let rawDesc = descMatch ? descMatch[1].replace(/<[^>]+>/g, "").trim() : "";

      if (rawDesc.length > 140) {
        rawDesc = rawDesc.substring(0, 140) + "...";
      }

      const titleLower = rawTitle.toLowerCase();
      const descLower = rawDesc.toLowerCase();

      // Check if item is relevant to design, dev, AI, or tools
      const isRelevant =
        titleLower.includes("design") ||
        titleLower.includes("ui") ||
        titleLower.includes("ux") ||
        titleLower.includes("ai") ||
        titleLower.includes("tool") ||
        titleLower.includes("figma") ||
        titleLower.includes("font") ||
        titleLower.includes("icon") ||
        titleLower.includes("motion") ||
        titleLower.includes("code") ||
        titleLower.includes("css") ||
        titleLower.includes("builder") ||
        descLower.includes("design") ||
        descLower.includes("tool") ||
        descLower.includes("ai");

      if (isRelevant) {
        const category = classifyCategory(rawTitle, rawDesc, sourceName);
        items.push({
          id: `live-${Buffer.from(rawLink).toString("base64").substring(0, 12)}`,
          name: rawTitle.split("-")[0].split("|")[0].trim(),
          description: rawDesc || `Discovered from ${sourceName} live feed.`,
          url: rawLink,
          category,
          isNew: true,
          tags: [sourceName, "Live Feed"],
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  return items;
}

export async function GET() {
  const fetchedTools: Resource[] = [];

  // Parallel fetch across live feed sources with a 3.5s timeout each
  await Promise.allSettled(
    FEED_SOURCES.map(async (source) => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const res = await fetch(source.url, {
          signal: controller.signal,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          },
          cache: "no-store",
        });

        clearTimeout(timeoutId);

        if (res.ok) {
          const xml = await res.text();
          const parsed = parseFeedItems(xml, source.name);
          fetchedTools.push(...parsed);
        }
      } catch {
        // Fall back gracefully if a single feed fails
      }
    })
  );

  // Deduplicate tools by URL
  const allTools = [...fetchedTools, ...initialResources];
  const uniqueToolsMap = new Map<string, Resource>();

  for (const tool of allTools) {
    if (!uniqueToolsMap.has(tool.url)) {
      uniqueToolsMap.set(tool.url, tool);
    }
  }

  const mergedResources = Array.from(uniqueToolsMap.values());

  return NextResponse.json(
    {
      success: true,
      count: mergedResources.length,
      newCount: fetchedTools.length,
      lastUpdated: new Date().toISOString(),
      resources: mergedResources,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
