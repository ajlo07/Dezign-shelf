import Link from "next/link";
import Footer from "@/components/Footer";
import {
  Scale,
  FileCheck,
  Globe,
  AlertCircle,
  Copyright,
  RefreshCw,
  ArrowLeft,
  Mail,
} from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | Dezign Shelf",
  description:
    "Read the Terms & Conditions governing the use of Dezign Shelf curated design resources directory.",
};

export default function TermsPage() {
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
          <Scale size={14} />
          <span>User Agreement</span>
        </div>
        <h1 className="hero-title">Terms &amp; Conditions</h1>
        <p className="hero-subtitle">
          Please read these terms carefully before using Dezign Shelf.
          Last updated: December 1, 2026.
        </p>
      </header>

      <div className="legal-card">
        <div className="legal-highlight-box">
          <strong>Key Terms:</strong> By accessing or browsing Dezign Shelf, you agree to these Terms and Conditions.
          Dezign Shelf is a free directory indexing third-party design tools, AI software, fonts, icons, and assets.
        </div>

        <section className="legal-section">
          <h2>
            <FileCheck size={20} className="text-accent" />
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using Dezign Shelf (&quot;the Website&quot;, &quot;we&quot;, &quot;our&quot;), you agree to comply with
            and be bound by these Terms &amp; Conditions and our Privacy Policy. If you do not agree with any part of these terms,
            you should discontinue use of the site.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <Globe size={20} className="text-accent" />
            2. Directory &amp; External Resources
          </h2>
          <p>
            Dezign Shelf functions as a curated index and directory of design tools, UI resources, fonts, icons, mockups, and AI software.
          </p>
          <ul>
            <li>
              <strong>Third-Party Ownership:</strong> All product names, logos, brands, trademarks, and registered trademarks listed on
              Dezign Shelf belong to their respective owners.
            </li>
            <li>
              <strong>External Links:</strong> Clicking a resource card opens external third-party websites. We do not host or own external software/tools
              and are not responsible for their availability, licensing terms, safety, or accuracy.
            </li>
            <li>
              <strong>Licensing:</strong> It is your responsibility to verify the licensing terms (e.g. personal vs. commercial use) of any third-party tool
              or asset you download or use from external sites.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>
            <Copyright size={20} className="text-accent" />
            3. Intellectual Property Rights
          </h2>
          <p>
            The original design system, website layout, branding, logos, code, and curated database of Dezign Shelf are protected by copyright laws.
            You may not scrape, copy, or redistribute the Dezign Shelf website database for commercial re-use without explicit written consent.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <AlertCircle size={20} className="text-accent" />
            4. Disclaimer of Warranties
          </h2>
          <p>
            Dezign Shelf is provided on an <strong>&quot;AS IS&quot;</strong> and <strong>&quot;AS AVAILABLE&quot;</strong> basis without any express or implied
            warranties. While we strive to keep external links and resource details up to date:
          </p>
          <ul>
            <li>We do not guarantee uninterrupted, error-free, or fully secure operation of the website.</li>
            <li>We make no warranties regarding the accuracy, completeness, or reliability of third-party resource listings.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>
            <Scale size={20} className="text-accent" />
            5. Limitation of Liability
          </h2>
          <p>
            In no event shall Dezign Shelf or its maintainers be held liable for any direct, indirect, incidental, consequential, or special damages arising out of
            or in connection with your use of the website or any third-party tools accessed through our directory.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <RefreshCw size={20} className="text-accent" />
            6. Modifications to Terms
          </h2>
          <p>
            We reserve the right to revise or modify these Terms &amp; Conditions at any time. Any changes will be published directly on this page with an updated
            effective date. Continued use of the website following any changes constitutes your acceptance of the updated terms.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <Mail size={20} className="text-accent" />
            7. Contact Us
          </h2>
          <p>
            If you have questions, feedback, or link removal requests regarding these Terms &amp; Conditions, please contact us via{" "}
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
