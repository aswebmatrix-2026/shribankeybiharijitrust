import Link from "next/link";
import type { Metadata } from "next";
import { PAGES } from "@/lib/pages";
import { TRUST, EVENTS, GALLERY } from "@/lib/config";
import { bg } from "@/lib/bg";

export function meta(path: string): Metadata {
  const p = PAGES[path];
  return { title: p.title, description: p.desc, keywords: p.keywords, alternates: { canonical: path },
    openGraph: { title: p.title, description: p.desc, url: path, images: ["/og-home.jpg"], locale: "en_IN" } };
}

export default function ContentPage({ path }: { path: string }) {
  const p = PAGES[path];
  const parts = path.split("/").filter(Boolean);
  const ld: object[] = [{ "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: ["", ...parts].map((s, i) => ({ "@type": "ListItem", position: i + 1,
      name: i === 0 ? "Home" : i === parts.length ? p.h1 : "Seva", item: TRUST.url + "/" + parts.slice(0, i).join("/") })) }];
  if (p.faqs.length) ld.push({ "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  const cards = path === "/events" ? EVENTS.map((e) => ({ t: e.title, s: `${e.date}, ${e.place}. ${e.desc}`, img: e.image, g: e.gradient, href: "/contact" }))
    : path === "/gallery" ? GALLERY.map((g) => ({ t: g.alt, s: "", img: g.src, g: g.gradient, href: "" }))
    : path === "/seva" ? Object.entries(PAGES).filter(([k]) => k.startsWith("/seva/")).map(([k, v]) => ({ t: v.h1, s: v.desc, img: "", g: "", href: k })) : [];
  return (
    <main className="legal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 className="section-title gold-text">{p.h1}</h1>
      <p className="lead">{p.answer}</p>
      {cards.length > 0 && <div className="page-grid">{cards.map((c) => (
        <article key={c.t} className="card gold-border">
          {c.img && <div role="img" aria-label={c.t} className="page-img" style={{ background: bg(c.img, c.g, "center") }} />}
          <h2>{c.href ? <Link href={c.href}>{c.t}</Link> : c.t}</h2><p>{c.s}</p>
        </article>))}</div>}
      {p.sections.map(([h, t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}
      {path === "/contact" && <p><a href={`mailto:${TRUST.email}`}>{TRUST.email}</a><br />{TRUST.phone}<br />{TRUST.city}, {TRUST.region}</p>}
      {path === "/donate" && <p>UPI: {TRUST.upiId}<br />{TRUST.bank.bankName}, A/C {TRUST.bank.accountNumber}, IFSC {TRUST.bank.ifsc}</p>}
      {p.faqs.length > 0 && <h2>Aksar pooche jaane wale sawal</h2>}
      {p.faqs.map(([q, a]) => <section key={q}><h3>{q}</h3><p>{a}</p></section>)}
      <p><Link href="/donate" className="btn btn-gold">Donate Now</Link></p>
    </main>
  );
}
