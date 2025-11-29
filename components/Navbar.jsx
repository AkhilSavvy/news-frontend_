"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "Top News", href: "/#topnews" },
  { label: "Sports", href: "/#sports" },
  { label: "Business", href: "/#business" },
  { label: "Technology", href: "/#technology" },
  { label: "Entertainment", href: "/#entertainment" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map((l) => l.href.replace("/#", ""));
      let current = "";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 120 && top > -500) {
            current = id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="site-header">
      {/* Breaking / Ticker */}
      <div className="breaking-bar">
        <div style={{ width: 120, paddingLeft: 12, fontWeight: 900 }}>ब्रेकिंग</div>
        <div className="ticker">
          {/* Replace these with dynamic breaking items if you have them */}
          गोवा में बड़ा विकास प्रोजेक्ट... • भारत-ब्रिटेन सहयोग पर बड़ा ऐलान... • शेयर मार्केट आज लाल निशान पर...
        </div>
      </div>

      {/* Main nav container */}
      <div className="container navbar">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          {/* Brand / Logo */}
          <Link href="/" className="brand">
            <div>
              <div className="logo">LiveHindustan<span style={{ color: "#111", fontWeight: 600, fontSize: 12, marginLeft: 6 }}>
                </span></div>
              <div className="tagline">Latest Hindi News & Breaking Updates</div>
            </div>
          </Link>

          {/* search & mobile toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="nav-search" style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                aria-label="Search"
                type="search"
                placeholder="खोजें (Search news)"
                className="form-control"
                style={{
                  width: 220,
                  height: 38,
                  borderRadius: 20,
                  padding: "6px 12px",
                  border: "1px solid #eee",
                  outline: "none",
                }}
              />
            </div>

            <button
              className="btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
              style={{
                border: "1px solid #eee",
                borderRadius: 8,
                padding: "6px 10px",
                background: "#fff",
              }}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Navigation links (desktop) */}
        <nav style={{ marginTop: 12, display: menuOpen ? "block" : undefined }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {links.map((link, idx) => {
                const id = link.href.replace("/#", "");
                return (
                  <Link
                    key={idx}
                    href={link.href}
                    className={`nav-link ${active === id ? "active" : ""}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* utility links */}
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Link href="/newsletter" className="nav-link" style={{ padding: "6px 10px", borderRadius: 6 }}>
                Newsletter
              </Link>
              <Link href="/subscribe" className="nav-link" style={{ padding: "6px 10px", borderRadius: 6 }}>
                Subscribe
              </Link>
            </div>
          </div>

          {/* Category pills row */}
          <div className="category-row" style={{ marginTop: 10 }}>
            <div className="category-pill">National</div>
            <div className="category-pill">State</div>
            <div className="category-pill">City</div>
            <div className="category-pill">Politics</div>
            <div className="category-pill">Opinion</div>
            <div className="category-pill">Lifestyle</div>
            <div className="category-pill">Videos</div>
          </div>
        </nav>
      </div>
    </header>
  );
}
