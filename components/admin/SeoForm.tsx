"use client";
import { useState } from "react";
import { TRUST } from "@/lib/config";

type FormState = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  faqs: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonical: string;
  city: string;
  region: string;
  aeoAnswer: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
};

const initial: FormState = {
  title: "", slug: "", excerpt: "", body: "", faqs: [{ question: "", answer: "" }],
  metaTitle: "", metaDescription: "", metaKeywords: "", canonical: "",
  city: TRUST.city, region: TRUST.region, aeoAnswer: "",
  ogTitle: "", ogDescription: "", ogImage: "",
};

function Counter({ value, min, max }: { value: number; min: number; max: number }) {
  const cls = value === 0 ? "" : value > max ? "bad" : value >= min ? "ok" : "warn";
  return <div className={`counter ${cls}`}>{value}/{max} chars (ideal: {min}–{max})</div>;
}

export default function SeoForm() {
  const [f, setF] = useState<FormState>(initial);
  const [status, setStatus] = useState("");

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setF((s) => ({ ...s, [k]: v }));

  const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9\u0900-\u097F]+/g, "-").replace(/(^-|-$)/g, "");

  const aeoSentences = f.aeoAnswer.split(/[.!?।]+/).map((s) => s.trim()).filter(Boolean).length;

  const setFaq = (i: number, key: "question" | "answer", v: string) => {
    const faqs = [...f.faqs];
    faqs[i] = { ...faqs[i], [key]: v };
    set("faqs", faqs);
  };

  const onSave = async () => {
    setStatus("Saving...");
    const payload = {
      ...f,
      metaKeywords: f.metaKeywords.split(",").map((k) => k.trim()).filter(Boolean),
      faqs: f.faqs.filter((q) => q.question && q.answer),
    };
    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    setStatus(res.ok ? `Saved: /blog/${json.slug}` : `Error: ${json.error}`);
  };

  return (
    <div className="admin">
      <h1 className="section-title gold-text">New Blog Post</h1>

      <fieldset>
        <legend>Content</legend>
        <div className="field">
          <label>Title</label>
          <input value={f.title} onChange={(e) => { set("title", e.target.value); set("slug", slugify(e.target.value)); }} />
        </div>
        <div className="field">
          <label>Slug</label>
          <input value={f.slug} onChange={(e) => set("slug", slugify(e.target.value))} />
          <small>URL: /blog/{f.slug || "your-slug"}</small>
        </div>
        <div className="field">
          <label>Excerpt</label>
          <textarea value={f.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
        </div>
        <div className="field">
          <label>Body (paragraphs ke beech khaali line chhodein)</label>
          <textarea style={{ minHeight: 220 }} value={f.body} onChange={(e) => set("body", e.target.value)} />
        </div>
      </fieldset>

      <fieldset>
        <legend>FAQs</legend>
        {f.faqs.map((q, i) => (
          <div key={i} style={{ marginBottom: 18 }}>
            <div className="field"><label>Question {i + 1}</label><input value={q.question} onChange={(e) => setFaq(i, "question", e.target.value)} /></div>
            <div className="field"><label>Answer</label><textarea value={q.answer} onChange={(e) => setFaq(i, "answer", e.target.value)} /></div>
          </div>
        ))}
        <button type="button" className="btn btn-ghost" onClick={() => set("faqs", [...f.faqs, { question: "", answer: "" }])}>+ Add FAQ</button>
      </fieldset>

      <fieldset>
        <legend>SEO Settings</legend>
        <div className="field">
          <label>Meta Title</label>
          <input value={f.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} />
          <Counter value={f.metaTitle.length} min={50} max={60} />
        </div>
        <div className="field">
          <label>Meta Description</label>
          <textarea value={f.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} />
          <Counter value={f.metaDescription.length} min={140} max={160} />
        </div>
        <div className="field">
          <label>Meta Keywords (comma separated)</label>
          <input value={f.metaKeywords} onChange={(e) => set("metaKeywords", e.target.value)} />
        </div>
        <div className="field">
          <label>Canonical URL (optional)</label>
          <input value={f.canonical} onChange={(e) => set("canonical", e.target.value)} placeholder={`${TRUST.url}/blog/${f.slug}`} />
        </div>

        <div className="preview">
          <div className="url">{TRUST.url.replace("https://", "")}/blog/{f.slug || "slug"}</div>
          <div className="t">{f.metaTitle || "Your meta title will appear here"}</div>
          <div className="d">{f.metaDescription || "Your meta description will appear here..."}</div>
        </div>
      </fieldset>

      <fieldset>
        <legend>GEO & AEO Settings</legend>
        <div className="row2">
          <div className="field"><label>Target City</label><input value={f.city} onChange={(e) => set("city", e.target.value)} /></div>
          <div className="field"><label>Target Region / State</label><input value={f.region} onChange={(e) => set("region", e.target.value)} /></div>
        </div>
        <div className="field">
          <label>AEO Direct Answer Summary</label>
          <textarea value={f.aeoAnswer} onChange={(e) => set("aeoAnswer", e.target.value)} />
          <small>{aeoSentences} sentence(s). Ideal: 2–3 sentences, seedha jawaab.</small>
        </div>
      </fieldset>

      <fieldset>
        <legend>Open Graph (Social Media)</legend>
        <div className="field"><label>OG Title</label><input value={f.ogTitle} onChange={(e) => set("ogTitle", e.target.value)} /></div>
        <div className="field"><label>OG Description</label><textarea value={f.ogDescription} onChange={(e) => set("ogDescription", e.target.value)} /></div>
        <div className="field">
          <label>OG Image URL (1200×630px recommended)</label>
          <input value={f.ogImage} onChange={(e) => set("ogImage", e.target.value)} placeholder="/og/annadan.jpg" />
        </div>
        <div className="wa-preview">
          <small style={{ color: "#25D366" }}>WhatsApp / Facebook Preview</small>
          <div style={{ fontWeight: 600, marginTop: 4 }}>{f.ogTitle || f.title || "Your post title"}</div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>{f.ogDescription || "Your description..."}</div>
        </div>
      </fieldset>

      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <button type="button" className="btn btn-gold" onClick={onSave}>Save & Publish</button>
        <span style={{ fontSize: 14 }}>{status}</span>
      </div>
    </div>
  );
}
