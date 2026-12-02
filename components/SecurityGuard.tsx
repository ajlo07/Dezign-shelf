"use client";

import { useEffect } from "react";

export default function SecurityGuard() {
  useEffect(() => {
    // 1. Disable Right-Click Context Menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // 2. Disable DevTools and Source-Viewing Keyboard Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;
      const key = e.key.toLowerCase();

      // F12 Key
      if (e.key === "F12") {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + Shift + I (Inspect Element)
      if (isCmdOrCtrl && e.shiftKey && key === "i") {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + Shift + J (Developer Console)
      if (isCmdOrCtrl && e.shiftKey && key === "j") {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + Shift + C (Element Picker)
      if (isCmdOrCtrl && e.shiftKey && key === "c") {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + Option/Alt + I / C / J / U (Mac DevTools & View Source)
      if (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c" || key === "u")) {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + U (View Page Source)
      if (isCmdOrCtrl && key === "u") {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + S (Save Page)
      if (isCmdOrCtrl && key === "s") {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + P (Print Page)
      if (isCmdOrCtrl && key === "p") {
        e.preventDefault();
        return false;
      }
    };

    // 3. Prevent Image & Asset Dragging
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      return false;
    };

    // Attach Event Listeners
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("dragstart", handleDragStart);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return null;
}
