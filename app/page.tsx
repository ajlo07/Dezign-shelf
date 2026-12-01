import ResourceGrid from "@/components/ResourceGrid";
import Footer from "@/components/Footer";
import { Zap, Layers, RefreshCw } from "lucide-react";

export default function HomePage() {
  const linkedinUrl =
    "https://www.linkedin.com/in/ajay-kumarkhaniya-3b1853236?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

  return (
    <>
      <header className="hero">
        <h1 className="hero-title">
          Everything a designer needs. <br />
          <span className="gradient-text">All in one place.</span>
        </h1>

        <p className="hero-subtitle">
          1,500+ handpicked design resources, AI tools, fonts & mockups. Updated daily.
        </p>

        <div className="hero-stats">
          <div className="stat-pill">
            <Zap size={14} />
            <span>1,500+ Resources</span>
          </div>
          <div className="stat-pill">
            <Layers size={14} />
            <span>17 Categories</span>
          </div>
          <div className="stat-pill">
            <RefreshCw size={14} />
            <span>Daily Updates</span>
          </div>
          <div className="stat-pill creator-pill">
            <span>By Dezign Shelf</span>
          </div>
        </div>
      </header>

      <ResourceGrid />

      <Footer />
    </>
  );
}
