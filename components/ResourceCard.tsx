"use client";

import React, { useState } from "react";
import type { Resource } from "@/data/resources";
import { useResourceContext } from "./ResourceContext";
import { getCategory } from "@/data/categories";
import { ExternalLink, Heart, Copy, Check, Sparkles } from "lucide-react";

export default function ResourceCard({ resource }: { resource: Resource }) {
  const { toggleBookmark, isBookmarked } = useResourceContext();
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const bookmarked = isBookmarked(resource.id);

  const categoryObj = getCategory(resource.category);

  // Extract hostname for favicon
  let domain = "";
  try {
    const parsed = new URL(resource.url);
    domain = parsed.hostname;
  } catch {
    domain = resource.url;
  }

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(resource.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(resource.id);
  };

  return (
    <div className={`card ${resource.featured ? "card-featured" : ""}`}>
      <div className="card-top">
        <div className="card-brand">
          <div className="favicon-box">
            {!imgFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                alt={resource.name}
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span className="favicon-fallback">{resource.name[0]?.toUpperCase()}</span>
            )}
          </div>
          <div className="card-badges">
            {resource.featured && (
              <span className="badge badge-featured">
                <Sparkles size={11} /> Featured
              </span>
            )}
            {resource.isNew && <span className="badge badge-new">New</span>}
          </div>
        </div>

        <div className="card-actions">
          <button
            className={`action-btn ${copied ? "active" : ""}`}
            onClick={handleCopy}
            title="Copy link"
            aria-label="Copy link"
          >
            {copied ? <Check size={14} className="icon-success" /> : <Copy size={14} />}
          </button>
          <button
            className={`action-btn ${bookmarked ? "bookmarked" : ""}`}
            onClick={handleBookmarkToggle}
            title={bookmarked ? "Remove bookmark" : "Bookmark resource"}
            aria-label="Bookmark"
          >
            <Heart size={14} fill={bookmarked ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-main-link"
      >
        <div className="card-title-row">
          <h3 className="card-name">{resource.name}</h3>
          <ExternalLink size={15} className="card-ext-icon" />
        </div>
        <p className="card-desc">{resource.description}</p>
      </a>

      <div className="card-footer">
        {categoryObj && (
          <span className="card-category-tag">{categoryObj.label}</span>
        )}
        {resource.tags && resource.tags.length > 0 && (
          <div className="card-tags">
            {resource.tags.slice(0, 2).map((t) => (
              <span key={t} className="card-tag">
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
