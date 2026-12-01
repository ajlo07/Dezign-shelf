"use client";

import React, { useMemo } from "react";
import type { Resource } from "@/data/resources";
import ResourceCard from "./ResourceCard";
import { useResourceContext } from "./ResourceContext";
import { categories } from "@/data/categories";
import { SearchX, SlidersHorizontal, Sparkles } from "lucide-react";

type Props = {
  items?: Resource[];
  title?: string;
  categorySlug?: string;
};

export default function ResourceGrid({ items, title, categorySlug }: Props) {
  const {
    resources: allResources,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
  } = useResourceContext();

  const sourceItems = items || allResources;

  // Sync category with URL search param on initial mount for Explore page
  React.useEffect(() => {
    if (typeof window !== "undefined" && !categorySlug) {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      if (catParam) {
        setSelectedCategory(catParam);
      }
    }
  }, [categorySlug, setSelectedCategory]);

  const handleCategoryClick = (slug: string) => {
    setSelectedCategory(slug);
    if (typeof window !== "undefined" && !categorySlug) {
      const url = slug === "all" ? window.location.pathname : `${window.location.pathname}?category=${slug}`;
      window.history.replaceState(null, "", url);
    }
  };

  // Filter and sort items dynamically
  const filteredItems = useMemo(() => {
    let result = [...sourceItems];

    // Filter by active category if not "all"
    const activeCat = categorySlug || (selectedCategory !== "all" ? selectedCategory : null);
    if (activeCat) {
      const targetCat = activeCat.toLowerCase().trim();
      result = result.filter(
        (r) => r.category && r.category.toLowerCase().trim() === targetCat
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          (r.tags && r.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    // Sort items
    if (sortBy === "featured") {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [sourceItems, categorySlug, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="resource-section">
      {/* Category Pills horizontal bar for fast filtering if on home page */}
      {!categorySlug && (
        <div className="filter-tabs-container">
          <div className="filter-tabs">
            <button
              className={`tab-chip ${selectedCategory === "all" ? "active" : ""}`}
              onClick={() => handleCategoryClick("all")}
            >
              All Resources ({allResources.length})
            </button>
            {categories.map((cat) => {
              const count = allResources.filter(
                (r) => r.category && r.category.toLowerCase().trim() === cat.slug.toLowerCase().trim()
              ).length;
              const isSelected = selectedCategory.toLowerCase().trim() === cat.slug.toLowerCase().trim();
              return (
                <button
                  key={cat.slug}
                  className={`tab-chip ${isSelected ? "active" : ""}`}
                  onClick={() => handleCategoryClick(cat.slug)}
                >
                  {cat.label}
                  <span className="chip-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Grid Sub-header with count & sort selector */}
      <div className="grid-sub-header">
        <div className="results-count">
          <Sparkles size={14} className="accent-sparkle" />
          <span>
            Showing <strong>{filteredItems.length}</strong> {filteredItems.length === 1 ? "resource" : "resources"}
          </span>
          {searchQuery && (
            <span className="search-tag-indicator">
              matching &quot;{searchQuery}&quot;
            </span>
          )}
        </div>

        <div className="sort-controls">
          <SlidersHorizontal size={14} className="sort-icon" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "featured" | "newest" | "name")}
            className="sort-select"
            aria-label="Sort resources"
          >
            <option value="featured">Featured First</option>
            <option value="newest">Newest First</option>
            <option value="name">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="empty-state">
          <SearchX size={44} className="empty-icon" />
          <h3>No matching resources found</h3>
          <p>Try searching for a different keyword or select another category.</p>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <ResourceCard key={item.id} resource={item} />
          ))}
        </div>
      )}
    </div>
  );
}
