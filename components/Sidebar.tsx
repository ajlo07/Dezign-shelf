"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/data/categories";
import { useResourceContext } from "./ResourceContext";
import {
  Compass,
  Heart,
  Sparkles,
  Wand2,
  Video,
  Type,
  Layout,
  Code,
  Smile,
  PenTool,
  Layers,
  Smartphone,
  Palette,
  BookOpen,
  Globe,
  Image as ImageIcon,
  Film,
  Grid,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Sparkles,
  Wand2,
  Video,
  Type,
  Layout,
  Code,
  Compass,
  Smile,
  Figma: PenTool,
  Layers,
  Smartphone,
  Palette,
  BookOpen,
  Globe,
  Image: ImageIcon,
  Film,
  Grid,
};

const LINKEDIN_URL =
  "https://www.linkedin.com/in/ajay-kumarkhaniya-3b1853236?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

export default function Sidebar() {
  const pathname = usePathname();
  const { resources, bookmarks, selectedCategory, setSelectedCategory } = useResourceContext();

  const getCategoryCount = (slug: string) => {
    return resources.filter(
      (r) => r.category && r.category.toLowerCase().trim() === slug.toLowerCase().trim()
    ).length;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Link href="/" className="brand" onClick={() => setSelectedCategory("all")}>
          <div className="brand-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/web_icon.png"
              alt="Dezign Shelf"
              className="brand-icon-img"
              width={38}
              height={38}
            />
          </div>
          <div className="brand-text">
            <span className="brand-title">Dezign Shelf</span>
            <span className="brand-sub">Curated Directory</span>
          </div>
        </Link>
      </div>

      <nav className="sidebar-nav" aria-label="Categories">
        <div className="sidebar-section-label">Navigation</div>
        <ul>
          <li>
            <Link
              href="/"
              className={pathname === "/" && selectedCategory === "all" ? "active" : ""}
              onClick={() => setSelectedCategory("all")}
            >
              <span className="nav-item-left">
                <Compass size={17} />
                <span>Explore All</span>
              </span>
              <span className="count-badge">{resources.length}</span>
            </Link>
          </li>
          <li>
            <Link
              href="/favorites"
              className={pathname === "/favorites" ? "active" : ""}
            >
              <span className="nav-item-left">
                <Heart size={17} />
                <span>Saved Tools</span>
              </span>
              {bookmarks.length > 0 && (
                <span className="count-badge accent-badge">
                  {bookmarks.length}
                </span>
              )}
            </Link>
          </li>
        </ul>

        <div className="sidebar-section-label">Categories</div>
        <ul>
          {categories.map((c) => {
            const IconComponent = ICON_MAP[c.icon] || Grid;
            const count = getCategoryCount(c.slug);
            const isActive =
              pathname === `/${c.slug}` ||
              (pathname === "/" && selectedCategory.toLowerCase().trim() === c.slug.toLowerCase().trim());

            return (
              <li key={c.slug}>
                <Link
                  href={`/${c.slug}`}
                  className={isActive ? "active" : ""}
                  onClick={() => setSelectedCategory(c.slug)}
                >
                  <span className="nav-item-left">
                    <IconComponent size={16} />
                    <span>{c.label}</span>
                  </span>
                  <div className="nav-item-right">
                    {c.isNew && <span className="badge badge-new-sm">New</span>}
                    <span className="count-badge">{count}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-links">
          <Link href="/about" className="sidebar-legal-link">
            About
          </Link>
          <span className="dot-sep">•</span>
          <Link href="/contact" className="sidebar-legal-link">
            Contact
          </Link>
          <span className="dot-sep">•</span>
          <Link href="/privacy" className="sidebar-legal-link">
            Privacy
          </Link>
          <span className="dot-sep">•</span>
          <Link href="/terms" className="sidebar-legal-link">
            Terms
          </Link>
        </div>
        <div className="sidebar-copyright">
          © {new Date().getFullYear()} Dezign Shelf
        </div>
      </div>
    </aside>
  );
}
