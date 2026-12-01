"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { Resource, initialResources } from "@/data/resources";

interface ResourceContextType {
  resources: Resource[];
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  sortBy: "featured" | "newest" | "name";
  setSortBy: (sort: "featured" | "newest" | "name") => void;
  isSyncing: boolean;
  lastSyncedAt: Date | null;
  newToolsToast: string | null;
  clearToast: () => void;
  triggerLiveSync: () => Promise<void>;
}

const ResourceContext = createContext<ResourceContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_BOOKMARKS = "design_shelf_bookmarks_v1";

export const ResourceProvider = ({ children }: { children: React.ReactNode }) => {
  const [resources, setResources] = useState<Resource[]>(initialResources);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"featured" | "newest" | "name">("featured");

  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [newToolsToast, setNewToolsToast] = useState<string | null>(null);

  // Function to fetch live tools from serverless API feed
  const fetchLiveTools = useCallback(async (showNotification = false) => {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/tools");
      if (res.ok) {
        const data = await res.json();
        if (data.resources && Array.isArray(data.resources)) {
          setResources((prev) => {
            const existingUrls = new Set(prev.map((r) => r.url));
            const freshItems = data.resources.filter(
              (r: Resource) => !existingUrls.has(r.url)
            );

            if (freshItems.length > 0) {
              if (showNotification) {
                setNewToolsToast(
                  `⚡ Auto-Update: ${freshItems.length} new design ${
                    freshItems.length === 1 ? "tool" : "tools"
                  } live synced!`
                );
              }
              return [...freshItems, ...prev];
            }
            return prev;
          });
          setLastSyncedAt(new Date());
        }
      }
    } catch (e) {
      console.warn("Live sync error, fallback to catalog", e);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Initial load and auto-update interval setup
  useEffect(() => {
    // Load stored bookmarks
    try {
      const storedBookmarks = localStorage.getItem(LOCAL_STORAGE_KEY_BOOKMARKS);
      if (storedBookmarks) {
        setBookmarks(JSON.parse(storedBookmarks));
      }
    } catch (e) {
      console.error(e);
    }

    // Read initial category param from URL on client mount
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      if (catParam) {
        setSelectedCategory(catParam);
      }
    }

    // Trigger initial live sync
    fetchLiveTools(false);

    // Auto-update polling interval (every 45 seconds)
    const interval = setInterval(() => {
      fetchLiveTools(true);
    }, 45000);

    return () => clearInterval(interval);
  }, [fetchLiveTools]);

  const toggleBookmark = useCallback((id: string) => {
    setBookmarks((prev) => {
      const updated = prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id];
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY_BOOKMARKS, JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  }, []);

  const isBookmarked = useCallback((id: string) => bookmarks.includes(id), [bookmarks]);

  const clearToast = useCallback(() => setNewToolsToast(null), []);

  const handleTriggerLiveSync = useCallback(() => fetchLiveTools(true), [fetchLiveTools]);

  const contextValue = useMemo(
    () => ({
      resources,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      sortBy,
      setSortBy,
      isSyncing,
      lastSyncedAt,
      newToolsToast,
      clearToast,
      triggerLiveSync: handleTriggerLiveSync,
    }),
    [
      resources,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      searchQuery,
      selectedCategory,
      sortBy,
      isSyncing,
      lastSyncedAt,
      newToolsToast,
      clearToast,
      handleTriggerLiveSync,
    ]
  );

  return (
    <ResourceContext.Provider value={contextValue}>
      {children}
    </ResourceContext.Provider>
  );
};

export const useResourceContext = () => {
  const context = useContext(ResourceContext);
  if (!context) {
    throw new Error("useResourceContext must be used within a ResourceProvider");
  }
  return context;
};
