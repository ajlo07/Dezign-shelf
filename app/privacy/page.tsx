import Link from "next/link";
import Footer from "@/components/Footer";
import {
  ShieldCheck,
  Lock,
  Eye,
  Database,
  ExternalLink,
  Cookie,
  ArrowLeft,
  Mail,
  Sliders,
  DollarSign,
  UserCheck,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Dezign Shelf — AdSense & Cookie Compliance",
  description:
    "Learn how Dezign Shelf handles user data, local storage, cookies, third-party advertising (Google AdSense), and data privacy policies.",
};

export default function PrivacyPage() {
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
          <ShieldCheck size={14} />
          <span>Privacy &amp; Cookie Compliance</span>
        </div>
        <h1 className="hero-title">Privacy Policy</h1>
        <p className="hero-subtitle">
          At Dezign Shelf, we respect your privacy and are committed to full transparency regarding cookies, data usage, and third-party advertising.
          Last updated: December 1, 2026.
        </p>
      </header>

      <div className="legal-card">
        <div className="legal-highlight-box">
          <strong>Summary for Visitors:</strong> Dezign Shelf is a free directory of curated design resources.
          We do not require user accounts or sell your personal data. We use local browser storage for saved tools and theme preferences, and may display third-party advertisements (such as Google AdSense) to support website operation.
        </div>

        <section className="legal-section">
          <h2>
            <Eye size={20} className="text-accent" />
            1. Information We Collect
          </h2>
          <p>
            Dezign Shelf operates as a privacy-conscious web directory.
            Here is how information is handled when you browse our site:
          </p>
          <ul>
            <li>
              <strong>No Mandatory Account Creation:</strong> You can access, search, and filter 1,500+ design tools without registering or providing personal identifiable information (PII).
            </li>
            <li>
              <strong>Local Browser Storage:</strong> Your saved bookmarks and light/dark theme choices are stored locally on your device via <code>localStorage</code> (keys: <code>ds_bookmarks</code> and <code>ds_theme</code>).
            </li>
            <li>
              <strong>Server Logs &amp; Analytics:</strong> Standard non-personally identifiable technical logs (such as IP address, browser type, referral URLs, and timestamp) are collected automatically for site security, stability, and traffic analytics.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>
            <DollarSign size={20} className="text-accent" />
            2. Google AdSense &amp; Third-Party Advertising Cookies
          </h2>
          <p>
            To keep Dezign Shelf 100% free for designers, developers, and creators, we partner with third-party advertising networks, including <strong>Google AdSense</strong>, to display advertisements.
          </p>
          <ul>
            <li>
              <strong>Third-Party Vendor Cookies:</strong> Google and other third-party vendors use cookies to serve ads based on a user&apos;s prior visits to Dezign Shelf or other websites on the Internet.
            </li>
            <li>
              <strong>Google&apos;s DART Cookie:</strong> Google&apos;s use of advertising cookies enables it and its partners to serve personalized ads to users based on their browsing history.
            </li>
            <li>
              <strong>Opting Out of Personalized Ads:</strong> You may opt out of personalized advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="creator-link"
              >
                Google Ad Settings
              </a>{" "}
              or by visiting{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="creator-link"
              >
                www.aboutads.info
              </a>.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>
            <Cookie size={20} className="text-accent" />
            3. Cookies &amp; Local Storage Usage
          </h2>
          <p>
            A cookie is a small text file stored on your browser. Dezign Shelf uses cookies and local storage for:
          </p>
          <ul>
            <li>
              <strong>Essential Preferences:</strong> Remembering your theme mode and saved tools across sessions.
            </li>
            <li>
              <strong>Ad Measurement &amp; Performance:</strong> Allowing advertising partners like Google AdSense to measure ad impressions and prevent fraud.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>
            <UserCheck size={20} className="text-accent" />
            4. Your Privacy Rights (GDPR &amp; CCPA)
          </h2>
          <p>Depending on your location, you have rights regarding your data privacy:</p>
          <ul>
            <li>
              <strong>The Right to Access / Delete:</strong> Since we do not maintain user databases, clearing your browser storage/cookies permanently deletes all stored data on your device.
            </li>
            <li>
              <strong>Opt-Out of Ad Personalization:</strong> European (GDPR) and California (CCPA) visitors can manage cookie consent preferences through their browser settings or ad network opt-out tools.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>
            <ExternalLink size={20} className="text-accent" />
            5. External Links Disclaimer
          </h2>
          <p>
            Dezign Shelf contains links to external third-party tools, plugins, fonts, and assets. We are not responsible for the content, security, or privacy policies of third-party websites. We encourage you to read the privacy statements of any external site you visit.
          </p>
        </section>

        <section className="legal-section">
          <h2>
            <Mail size={20} className="text-accent" />
            6. Contact &amp; Privacy Queries
          </h2>
          <p>
            If you have questions regarding this Privacy Policy or Google AdSense compliance, please visit our{" "}
            <Link href="/contact" className="creator-link">
              Contact Page
            </Link>{" "}
            or contact us directly via{" "}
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
