import Link from "next/link";
import Logo from "./Logo";
import { TRUST } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo size={64} />
          <p style={{ marginTop: 16, maxWidth: 360 }}>
            {TRUST.name} ek seva-samarpit trust hai jo bhakti, karuna aur samajik kalyan ke liye samarpit hai.
          </p>
        </div>
        <div>
          <h4>Navigation</h4>
          <Link href="/mission">Mission</Link>
          <Link href="/seva">Seva</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/volunteer">Volunteer</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Donate</h4>
          <Link href="/donate">UPI / Bank Transfer</Link>
          <Link href="/events">Events</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{TRUST.city}, {TRUST.region}</p>
          <a href={`mailto:${TRUST.email}`}>{TRUST.email}</a>
          <p>{TRUST.phone}</p>
          <p>Instagram · Facebook · YouTube</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} {TRUST.name}. All rights reserved.
        </span>
        <span className="credit">
          Made and developed by{" "}
          <a href="https://www.aswebmatrix.com" target="_blank" rel="noopener noreferrer" className="credit-link">
            AS Web Matrix Team
          </a>
        </span>
        <span>
          <Link href="/privacy" style={{ display: "inline" }}>Privacy Policy</Link> ·{" "}
          <Link href="/terms" style={{ display: "inline" }}>Terms & Conditions</Link>
        </span>
      </div>
    </footer>
  );
}