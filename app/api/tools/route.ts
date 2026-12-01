import { NextResponse } from "next/server";
import { initialResources, Resource } from "@/data/resources";

export const dynamic = "force-dynamic";

// Live feed sources for auto-updating new design tools
const FEED_URLS = [
  "https://www.producthunt.com/feed",
  "https://hnrss.org/show?q=design+OR+figma+OR+css+OR+ui+OR+font",
];

// Helper to determine category from title/description keywords
function classifyCategory(title: string, desc: string): string {
  const text = `${title} ${desc}`.toLowerCase();
  if (text.includes("ai") || text.includes("gpt") || text.includes("prompt") || text.includes("llm")) return "ai-tools";
  if (text.includes("motion") || text.includes("animat") || text.includes("video") || text.includes("lottie")) return "motion";
  if (text.includes("effect") || text.includes("shader") || text.includes("canvas") || text.includes("webgl")) return "effects";
  if (text.includes("font") || text.includes("type") || text.includes("typography") || text.includes("lettering")) return "fonts";
  if (text.includes("figma") || text.includes("plugin")) return "figma";
  if (text.includes("code") || text.includes("react") || text.includes("tailwind") || text.includes("component")) return "coding";
  if (text.includes("mockup") || text.includes("3d") || text.includes("render")) return "mockups";
  if (text.includes("color") || text.includes("palette") || text.includes("gradient")) return "color";
  if (text.includes("icon") || text.includes("svg")) return "icons";
  if (text.includes("background") || text.includes("pattern")) return "backgrounds";
  if (text.includes("illustration") || text.includes("draw")) return "illustrations";
  if (text.includes("builder") || text.includes("no-code") || text.includes("website")) return "builders";
  return "nice-finds";
}

// Simple XML parser for RSS items
function parseRssItems(xmlText: string): Resource[] {
  const items: Resource[] = [];
  const itemMatches = xmlText.match(/<item>[\s\S]*?<\/item>/gi) || [];

  for (const itemXml of itemMatches.slice(0, 10)) {
    const titleMatch = itemXml.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i);
    const linkMatch = itemXml.match(/<link>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/i);
    const descMatch = itemXml.match(/<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/i);

    if (titleMatch && linkMatch) {
      const rawTitle = titleMatch[1].trim();
      const rawLink = linkMatch[1].trim();
      let rawDesc = descMatch ? descMatch[1].replace(/<[^>]+>/g, "").trim() : "";

      if (rawDesc.length > 140) {
        rawDesc = rawDesc.substring(0, 140) + "...";
      }

      // Filter out non-design tools
      const titleLower = rawTitle.toLowerCase();
      if (
        titleLower.includes("design") ||
        titleLower.includes("ui") ||
        titleLower.includes("ux") ||
        titleLower.includes("figma") ||
        titleLower.includes("font") ||
        titleLower.includes("icon") ||
        titleLower.includes("motion") ||
        titleLower.includes("palette") ||
        titleLower.includes("css") ||
        titleLower.includes("canvas") ||
        titleLower.includes("mockup")
      ) {
        const category = classifyCategory(rawTitle, rawDesc);
        items.push({
          id: `live-${Buffer.from(rawLink).toString("base64").substring(0, 12)}`,
          name: rawTitle.split("-")[0].trim(),
          description: rawDesc || "Newly launched design tool discovered from live feed.",
          url: rawLink,
          category,
          isNew: true,
          tags: ["Live Feed", "Auto-Updated"],
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  return items;
}

export async function GET() {
  const fetchedTools: Resource[] = [];

  // Try fetching live feeds with timeout
  for (const feedUrl of FEED_URLS) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch(feedUrl, {
        signal: controller.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
        cache: "no-store",
      });

      clearTimeout(timeoutId);

      if (res.ok) {
        const xml = await res.text();
        const parsed = parseRssItems(xml);
        fetchedTools.push(...parsed);
      }
    } catch {
      // Gracefully fall back to catalog items on timeout or network error
    }
  }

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
