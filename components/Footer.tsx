import Link from "next/link";
import { Sparkles, Heart, Compass, ShieldCheck, Mail, Globe, Layers, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const linkedinUrl =
    "https://www.linkedin.com/in/ajay-kumarkhaniya-3b1853236?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Column 1: Brand Info */}
        <div className="footer-col footer-col-brand">
          <Link href="/" className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/web_icon.png"
              alt="Dezign Shelf"
              className="footer-brand-logo"
              width={32}
              height={32}
            />
            <span className="footer-brand-name">Dezign Shelf</span>
          </Link>
          <p className="footer-brand-desc">
            A free, handpicked directory of 1,500+ design resources, AI tools, fonts, mockups, and UI kits for designers and developers.
          </p>
          <div className="footer-ads-notice">
            <Sparkles size={13} className="text-accent" />
            <span>Supported by unobtrusive ads to keep content 100% free.</span>
          </div>
        </div>

        {/* Column 2: Quick Navigation */}
        <div className="footer-col">
          <h4 className="footer-col-title">Explore</h4>
          <ul className="footer-nav-list">
            <li>
              <Link href="/" className="footer-link">
                Explore All Tools
              </Link>
            </li>
            <li>
              <Link href="/favorites" className="footer-link">
                Saved Favorites
              </Link>
            </li>
            <li>
              <Link href="/ai-tools" className="footer-link">
                AI Generators
              </Link>
            </li>
            <li>
              <Link href="/figma-plugins" className="footer-link">
                Figma Plugins
              </Link>
            </li>
            <li>
              <Link href="/3d-assets" className="footer-link">
                3D Resources
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Legal & Information */}
        <div className="footer-col">
          <h4 className="footer-col-title">Company &amp; Legal</h4>
          <ul className="footer-nav-list">
            <li>
              <Link href="/about" className="footer-link">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="footer-link">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="footer-link">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact & Creator */}
        <div className="footer-col">
          <h4 className="footer-col-title">Get in Touch</h4>
          <ul className="footer-nav-list">
            <li>
              <a
                href="mailto:contact.dezignshelf@gmail.com"
                className="footer-link footer-contact-email"
              >
                <Mail size={14} />
                <span>contact.dezignshelf@gmail.com</span>
              </a>
            </li>
            <li>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <Globe size={14} />
                <span>LinkedIn Profile ↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <p className="copyright-text">
          © {new Date().getFullYear()} Dezign Shelf. All rights reserved.
        </p>

        <div className="footer-legal-inline">
          <Link href="/about">About</Link>
          <span className="dot-sep">•</span>
          <Link href="/contact">Contact</Link>
          <span className="dot-sep">•</span>
          <Link href="/privacy">Privacy Policy</Link>
          <span className="dot-sep">•</span>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
