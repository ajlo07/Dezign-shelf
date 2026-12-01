import Link from "next/link";
import Footer from "@/components/Footer";
import {
  Sparkles,
  Target,
  Users,
  Compass,
  Zap,
  Layers,
  CheckCircle2,
  ArrowLeft,
  Mail,
  Heart,
} from "lucide-react";

export const metadata = {
  title: "About Us | Dezign Shelf — Curated Design Resources & Tools",
  description:
    "Learn about Dezign Shelf, our mission to index top-tier design tools, AI software, fonts, icons, and mockups for creators worldwide.",
};

export default function AboutPage() {
  const linkedinUrl =
    "https://www.linkedin.com/in/ajay-kumarkhaniya-3b1853236?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

  return (
    <div className="legal-container">
      <Link href="/" className="legal-back-link">
        <ArrowLeft size={16} />
        <span>Back to Explore</span>
      </Link>

      <header className="hero">
        <div className="hero-announcement">
          <Sparkles size={14} className="hero-sparkle" />
          <span>Our Story & Mission</span>
        </div>
        <h1 className="hero-title">About Dezign Shelf</h1>
        <p className="hero-subtitle">
          Dezign Shelf is a free, hand-curated directory designed to help creators, designers,
          and developers discover the best tools, AI generators, fonts, mockups, and UI assets.
        </p>
      </header>

      <div className="legal-card">
        <div className="legal-highlight-box">
          <strong>Our Mission:</strong> To eliminate the hassle of bookmarking scattered design tools
          by maintaining a single, lightning-fast, and updated repository of 1,500+ design resources.
        </div>

        <section className="legal-section">
          <h2>
            <Target size={20} className="text-accent" />
            What is Dezign Shelf?
          </h2>
          <p>
            Finding high-quality design assets and modern AI-powered workflow tools can be time-consuming.
            Dezign Shelf solves this problem by serving as a central hub where creative professionals can filter,
            search, and save top-tier design resources across 17+ specialized categories.
          </p>
          <p>
            Whether you are looking for free SVG icons, 3D illustrations, color palette generators, typography foundries,
            or cutting-edge AI photo editors, Dezign Shelf organizes them into an intuitive interface.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <Zap size={20} className="text-accent" />
            Key Features
          </h2>
          <ul>
            <li>
              <strong>1,500+ Curated Resources:</strong> Handpicked tools vetted for utility, quality, and accessibility.
            </li>
            <li>
              <strong>17 Specialized Categories:</strong> Ranging from Motion Templates, Figma Plugins, 3D Assets, AI Tools, and Icons.
            </li>
            <li>
              <strong>Instant Local Bookmarking:</strong> Save your favorite tools with a single click—no registration required.
            </li>
            <li>
              <strong>Fast Keyboard Search:</strong> Press <code>⌘K</code> or <code>Ctrl+K</code> anytime to find tools instantly.
            </li>
            <li>
              <strong>Dark & Light Theme:</strong> Designed with modern UI standards for seamless usage day or night.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>
            <Users size={20} className="text-accent" />
            Who is Behind Dezign Shelf?
          </h2>
          <p>
            Dezign Shelf is an independent platform dedicated to curating clean, functional, and cutting-edge design tools and resources for the global creative community.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <Heart size={20} className="text-accent" />
            Free & Transparency Policy
          </h2>
          <p>
            Dezign Shelf is 100% free to access for everyone. To help support ongoing hosting, curation, and site maintenance costs,
            we may display unobtrusive third-party advertisements (such as Google AdSense) or affiliate links. We strictly ensure that ad placement does not compromise site performance or user experience.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <Mail size={20} className="text-accent" />
            Get in Touch
          </h2>
          <p>
            Have a tool recommendation, feedback, or business inquiry? We would love to hear from you! Visit our{" "}
            <Link href="/contact" className="creator-link">
              Contact Page
            </Link>{" "}
            or connect with us directly on{" "}
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="creator-link"
            >
              LinkedIn
            </a>.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
