"use client";

import React from "react";
import ResourceCard from "@/components/ResourceCard";
import Footer from "@/components/Footer";
import { useResourceContext } from "@/components/ResourceContext";
import { Heart, SearchX } from "lucide-react";
import Link from "next/link";

export default function FavoritesPage() {
  const { resources, bookmarks } = useResourceContext();

  const savedResources = resources.filter((r) => bookmarks.includes(r.id));

  return (
    <>
      <header className="hero">
        <div className="hero-badge-pill">
          <Heart size={14} fill="currentColor" className="text-red" />
          <span>Saved Tools</span>
        </div>
        <h1>Your Favorite Resources</h1>
        <p>
          Quick access to all the design tools, fonts, and assets you saved.
        </p>
      </header>

      {savedResources.length === 0 ? (
        <div className="empty-state">
          <Heart size={44} className="empty-icon text-muted" />
          <h3>No saved resources yet</h3>
          <p>
            Click the heart icon on any card to save your favorite tools here.
          </p>
          <Link href="/" className="btn btn-primary">
            Explore All Resources
          </Link>
        </div>
      ) : (
        <div className="grid">
          {savedResources.map((item) => (
            <ResourceCard key={item.id} resource={item} />
          ))}
        </div>
      )}

      <Footer />
    </>
  );
}
}
