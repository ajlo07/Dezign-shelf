import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { ResourceProvider } from "@/components/ResourceContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dezign Shelf — Top rated resources & tools for designers",
  description:
    "1,500+ handpicked design resources, AI tools, motion templates, fonts, icons, color palettes, mockups & Figma kits. Live auto-updated daily.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <ResourceProvider>
          <div className="shell">
            <Sidebar />
            <div className="main-wrapper">
              <Navbar />
              <main className="content">{children}</main>
            </div>
          </div>
        </ResourceProvider>
      </body>
    </html>
  );
}
