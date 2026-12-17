"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { TRUST } from "@/lib/config";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/mission", label: "Mission" },
  { href: "/seva", label: "Seva" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className="navbar">
        <Link href="/" className="brand" onClick={close}>
          <Logo size={44} />
          <span>
            SHRI BANKEY BIHARI TRUST
            <br />
            <span className="hindi" style={{ color: "var(--gold)", fontSize: 12 }}>{TRUST.hindiName}</span>
          </span>
        </Link>

        <nav className="desktop-nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <Link href="/donate" className="btn btn-gold" style={{ padding: "8px 20px" }}>Donate</Link>
        </nav>

        <button
          className={`menu-toggle ${open ? "is-open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Menu band karein" : "Menu kholen"}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
        ))}
        <Link href="/donate" className="btn btn-gold" onClick={close}>Donate</Link>
      </div>
    </>
  );
}