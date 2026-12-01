"use client";

import React, { useState, useEffect, useRef } from "react";
import { useResourceContext } from "./ResourceContext";
import { Search, Sun, Moon, X, Shuffle, RefreshCw, Radio } from "lucide-react";

export default function Navbar() {
  const {
    searchQuery,
    setSearchQuery,
    resources,
    isSyncing,
    lastSyncedAt,
    newToolsToast,
    clearToast,
    triggerLiveSync,
  } = useResourceContext();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("ds_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }

    // Keyboard shortcut to focus search input: Cmd+K / Ctrl+K
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("ds_theme", newTheme);
  };

  const handleRandomDiscover = () => {
    if (resources.length > 0) {
      const randomIndex = Math.floor(Math.random() * resources.length);
      const chosen = resources[randomIndex];
      window.open(chosen.url, "_blank");
    }
  };

  return (
    <header className="top-navbar">
      {/* Toast Notification for Auto-Discovered Tools */}
      {newToolsToast && (
        <div className="toast-banner">
          <span>{newToolsToast}</span>
          <button className="toast-close" onClick={clearToast}>
            <X size={14} />
          </button>
        </div>
      )}

      <div className="navbar-controls">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search tools, fonts, effects, AI... (⌘K)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery ? (
            <button
              className="search-clear-btn"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="search-kbd">⌘K</kbd>
          )}
        </div>

        <div className="navbar-actions">
          {/* Live Auto-Update Sync Status Indicator */}
          <button
            className={`sync-indicator-btn ${isSyncing ? "syncing" : ""}`}
            onClick={() => triggerLiveSync()}
            title={
              lastSyncedAt
                ? `Live Web Sync Active. Last updated: ${lastSyncedAt.toLocaleTimeString()}`
                : "Checking web for newly launched design tools..."
            }
          >
            <Radio size={12} className="live-pulse-icon" />
            <span className="sync-text hide-mobile">
              {isSyncing ? "Syncing..." : "Live Auto-Update"}
            </span>
            <RefreshCw size={12} className={`sync-spin ${isSyncing ? "spinning" : ""}`} />
          </button>

          <button
            className="btn btn-secondary btn-icon-text"
            onClick={handleRandomDiscover}
            title="Discover a random design tool"
          >
            <Shuffle size={15} />
            <span className="hide-mobile">Feeling Lucky</span>
          </button>

          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle light/dark theme"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
