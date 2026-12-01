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

  // Filter and sort items dynamically
  const filteredItems = useMemo(() => {
    let result = [...sourceItems];

    // Filter by active category if not "all"
    if (categorySlug) {
      result = result.filter((r) => r.category === categorySlug);
    } else if (selectedCategory !== "all") {
      result = result.filter((r) => r.category === selectedCategory);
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
              onClick={() => setSelectedCategory("all")}
            >
              All Resources ({allResources.length})
            </button>
            {categories.map((cat) => {
              const count = allResources.filter((r) => r.category === cat.slug).length;
              return (
                <button
                  key={cat.slug}
                  className={`tab-chip ${selectedCategory === cat.slug ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat.slug)}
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
