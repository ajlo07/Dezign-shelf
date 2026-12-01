"use client";

import React, { useState } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import {
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  ArrowLeft,
  Globe,
  Clock,
  Sparkles,
  HelpCircle,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Tool Submission / Inquiry",
    message: "",
  });

  const linkedinUrl =
    "https://www.linkedin.com/in/ajay-kumarkhaniya-3b1853236?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="legal-container">
      <Link href="/" className="legal-back-link">
        <ArrowLeft size={16} />
        <span>Back to Explore</span>
      </Link>

      <header className="hero">
        <div className="hero-announcement">
          <MessageSquare size={14} />
          <span>Get In Touch</span>
        </div>
        <h1 className="hero-title">Contact Us</h1>
        <p className="hero-subtitle">
          Have a question, feedback, or a new design tool you&apos;d like us to feature? Send us a message below.
        </p>
      </header>

      <div className="legal-card">
        <div className="contact-grid">
          {/* Left Column: Info Cards */}
          <div className="contact-info-col">
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Mail size={20} />
              </div>
              <div>
                <h3>Email Us</h3>
                <p className="contact-info-text">
                  Direct support &amp; inquiries:
                </p>
                <a
                  href="mailto:contact.dezignshelf@gmail.com"
                  className="contact-link-highlight"
                >
                  contact.dezignshelf@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Globe size={20} />
              </div>
              <div>
                <h3>Connect on LinkedIn</h3>
                <p className="contact-info-text">
                  Follow &amp; message the creator directly:
                </p>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-highlight"
                >
                  LinkedIn Profile ↗
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Clock size={20} />
              </div>
              <div>
                <h3>Response Time</h3>
                <p className="contact-info-text">
                  We review messages daily and typically respond within 24–48 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-col">
            {submitted ? (
              <div className="contact-success-state">
                <CheckCircle2 size={48} className="text-accent" />
                <h2>Thank You!</h2>
                <p>
                  Your message has been received. We will review your inquiry and get back to you shortly.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "Tool Submission / Inquiry", message: "" });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3 className="form-title">Send a Message</h3>

                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="form-input"
                  >
                    <option value="Tool Submission / Inquiry">Suggest a Design Tool</option>
                    <option value="General Question">General Inquiry</option>
                    <option value="Bug Report">Report Broken Link / Issue</option>
                    <option value="Advertising / Sponsorship">Advertising &amp; Partnerships</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Write your message or tool details here..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="form-textarea"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-submit">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
