"use client";
import { useEffect, useRef, useState } from "react";
import { TRUST } from "@/lib/config";
import type { Faq, Post } from "@/lib/blog";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9\u0900-\u097F]+/g, "-").replace(/^-|-$/g, "");
const list = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
const TABS = ["Content", "SEO", "GEO/AEO", "FAQs", "Open Graph"];

// "Q: … A: …", numbered ya blank line se alag Q&A
function parseFaqs(text: string): Faq[] {
  const t = text.replace(/\r/g, "").trim();
  const blocks = /^\s*Q\s*[:.]/im.test(t) ? t.split(/^\s*(?=Q\s*[:.])/im)
    : /^\s*\d+[.)]\s/m.test(t) ? t.split(/^\s*(?=\d+[.)]\s)/m) : t.split(/\n\s*\n/);
  return blocks.map((b) => {
    const clean = b.trim().replace(/^(Q\s*[:.]|\d+[.)])\s*/i, "");
    const m = clean.match(/^([\s\S]*?)(?:\n|\s(?=A\s*:))([\s\S]*)$/);
    return { question: m?.[1].trim() ?? "", answer: m?.[2].trim().replace(/^A\s*[:.]\s*/i, "") ?? "" };
  }).filter((f) => f.question && f.answer);
}

async function upload(file: File): Promise<string> {
  const s = await (await fetch("/api/admin/sign", { method: "POST" })).json();
  if (s.error) throw new Error(s.error);
  const form = new FormData();
  Object.entries<string>(s.fields).forEach(([k, v]) => form.append(k, v));
  form.append("file", file);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${s.cloud}/image/upload`, { method: "POST", body: form });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || "Upload failed");
  return json.secure_url.replace("/upload/", "/upload/f_auto,q_auto/");
}

function ImageDrop({ label, value, onChange, onError }: { label: string; value: string; onChange: (v: string) => void; onError: (m: string) => void }) {
  const take = async (file?: File) => {
    if (!file) return;
    onError("Image upload ho rahi hai…");
    try { onChange(await upload(file)); onError("Image upload ho gayi"); } catch (e) { onError((e as Error).message); }
  };
  return (
    <div className="field">
      <label>{label}</label>
      <label className="drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); take(e.dataTransfer.files[0]); }}>
        {value ? <img src={value} alt="" /> : "☁️ Click or drag & drop image here (1200×630px)"}
        <input type="file" accept="image/*" hidden onChange={(e) => take(e.target.files?.[0])} />
      </label>
      {value && <button type="button" className="btn" onClick={() => onChange("")}>Remove image</button>}
    </div>
  );
}

export default function SeoForm({ initial }: { initial?: Post }) {
  const [tab, setTab] = useState(TABS[0]);
  const [status, setStatus] = useState("");
  const [paste, setPaste] = useState("");
  const [faqs, setFaqs] = useState<Faq[]>(initial?.faqs ?? []);
  const [oldSlug, setOldSlug] = useState(initial?.slug);
  const [f, setF] = useState({
    title: initial?.title ?? "", slug: initial?.slug ?? "", category: initial?.category ?? "", excerpt: initial?.excerpt ?? "",
    author: initial?.author ?? "Trust Team", tags: initial?.tags?.join(", ") ?? "", cover: initial?.cover ?? "",
    metaTitle: initial?.seo.metaTitle ?? "", metaDescription: initial?.seo.metaDescription ?? "",
    keywords: initial?.seo.metaKeywords.join(", ") ?? "", canonical: initial?.seo.canonical ?? "",
    city: initial?.geo.city ?? TRUST.city, region: initial?.geo.region ?? TRUST.region, aeo: initial?.aeoAnswer ?? "",
    ogTitle: initial?.og.title ?? "", ogDescription: initial?.og.description ?? "", ogImage: initial?.og.image ?? "",
  });
  type K = keyof typeof f;
  const set = (k: K, v: string) => setF((s) => ({ ...s, [k]: v }));
  const ed = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ed.current) ed.current.innerHTML = initial?.body ?? ""; }, [initial]);

  const cmd = (c: string, v?: string) => { ed.current?.focus(); document.execCommand(c, false, v); };
  const html = (v: string) => cmd("insertHTML", v);
  const toc = () => {
    const items = Array.from(ed.current!.querySelectorAll("h2,h3")).map((h, i) => {
      h.id = `s${i + 1}`;
      const a = document.createElement("a");
      a.href = `#s${i + 1}`; a.textContent = h.textContent;
      return `<li>${a.outerHTML}</li>`;
    });
    if (items.length) html(`<ul>${items.join("")}</ul>`); else setStatus("TOC ke liye pehle H2/H3 headings daalein");
  };
  const tools: [string, () => void][] = [
    ["B", () => cmd("bold")], ["I", () => cmd("italic")], ["U", () => cmd("underline")], ["S", () => cmd("strikeThrough")],
    ...["H1", "H2", "H3", "P"].map((t): [string, () => void] => [t, () => cmd("formatBlock", t)]),
    ["UL", () => cmd("insertUnorderedList")], ["OL", () => cmd("insertOrderedList")], ["</>", () => cmd("formatBlock", "PRE")],
    ["🔗", () => { const u = prompt("Link URL"); if (u) cmd("createLink", u); }],
    ["🖼", () => { const i = document.createElement("input"); i.type = "file"; i.accept = "image/*";
      i.onchange = async () => { try { const u = await upload(i.files![0]); html(`<img src="${u}" alt="">`); } catch (e) { setStatus((e as Error).message); } };
      i.click(); }],
    ["—", () => cmd("insertHorizontalRule")],
    ["▦ Table", () => html("<table><tr><th>Heading</th><th>Heading</th></tr><tr><td>Text</td><td>Text</td></tr></table><p><br></p>")],
    ["❝", () => cmd("formatBlock", "BLOCKQUOTE")], ["Tx", () => cmd("removeFormat")],
    ["📋 Plain", async () => { try { cmd("insertText", await navigator.clipboard.readText()); } catch { setStatus("Ctrl+Shift+V se plain paste karein"); } }],
    ["📑 TOC", toc], ["↩", () => cmd("undo")], ["↪", () => cmd("redo")],
  ];

  const save = async (draft: boolean) => {
    const body = ed.current!.innerHTML;
    const title = f.metaTitle || f.title, desc = f.metaDescription || f.excerpt;
    const post: Post = {
      slug: f.slug, title: f.title, excerpt: f.excerpt, body, category: f.category, tags: list(f.tags), cover: f.cover, draft,
      author: f.author, publishedAt: initial?.publishedAt ?? new Date().toISOString().slice(0, 10),
      coverGradient: "linear-gradient(135deg,#E87516,#581D17)",
      seo: { metaTitle: title, metaDescription: desc, metaKeywords: list(f.keywords), canonical: f.canonical },
      geo: { city: f.city, region: f.region, regionCode: TRUST.regionCode },
      aeoAnswer: f.aeo || f.excerpt, faqs: faqs.filter((q) => q.question && q.answer),
      og: { title: f.ogTitle || title, description: f.ogDescription || desc, image: f.ogImage || f.cover || "/og-home.jpg" },
    };
    setStatus("Saving…");
    const res = await fetch("/api/admin/posts", { method: "POST", body: JSON.stringify({ post, oldSlug }) });
    const json = await res.json().catch(() => ({ error: "Server error" }));
    if (res.ok) setOldSlug(json.slug);
    setStatus(res.ok ? (draft ? "Draft saved" : `Published: /blog/${json.slug}`) : `Error: ${json.error}`);
  };

  const field = (label: string, k: K, area = false, max?: number) => (
    <div className="field">
      <label>{label}</label>
      {area ? <textarea value={f[k]} onChange={(e) => set(k, e.target.value)} /> : <input value={f[k]} onChange={(e) => set(k, e.target.value)} />}
      {max && <small style={{ color: f[k].length > max ? "#ff8a80" : undefined }}>{f[k].length}/{max} chars</small>}
    </div>
  );
  const host = TRUST.url.replace("https://", "");

  return (
    <div className="admin">
      <p><a href="/admin">All posts</a></p>
      <h1 className="section-title gold-text">{initial ? "Edit Post" : "New Blog Post"}</h1>
      <div className="row-actions">{TABS.map((t) => <button key={t} type="button" className={`btn ${tab === t ? "btn-gold" : ""}`} onClick={() => setTab(t)}>{t}</button>)}</div>

      <div hidden={tab !== "Content"}>
        <div className="field"><label>Post Title *</label><input value={f.title} onChange={(e) => setF((s) => ({ ...s, title: e.target.value, slug: oldSlug ? s.slug : slugify(e.target.value) }))} /></div>
        <div className="field"><label>Slug (URL)</label><input value={f.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} /><small>URL: /blog/{f.slug || "your-slug"}</small></div>
        {field("Category", "category")}
        {field("Excerpt / Short Description", "excerpt", true)}
        {field("Author", "author")}
        {field("Tags (comma separated)", "tags")}
        <ImageDrop label="Cover Image" value={f.cover} onChange={(v) => set("cover", v)} onError={setStatus} />
        <div className="field">
          <label>Blog Content *</label>
          <div className="toolbar">{tools.map(([name, run]) => <button key={name} type="button" onMouseDown={(e) => e.preventDefault()} onClick={run}>{name}</button>)}</div>
          <div ref={ed} className="editor post-body" contentEditable suppressContentEditableWarning />
        </div>
      </div>

      <div hidden={tab !== "SEO"}>
        {field("Meta Title", "metaTitle", false, 60)}
        {field("Meta Description", "metaDescription", true, 160)}
        {field("Meta Keywords (comma separated)", "keywords")}
        {field("Canonical URL (optional)", "canonical")}
        <div className="preview"><div className="url">{host}/blog/{f.slug}</div><div className="t">{f.metaTitle || f.title || "Your Post Title"}</div><div className="d">{f.metaDescription || f.excerpt || "Meta description"}</div></div>
      </div>

      <div hidden={tab !== "GEO/AEO"}>
        {field("Target City", "city")}
        {field("Target Region / State", "region")}
        {field("AEO Direct Answer Summary (2–4 sentences)", "aeo", true)}
      </div>

      <div hidden={tab !== "FAQs"}>
        <div className="field"><label>Paste FAQs (Q:/A:, numbered ya blank line se alag)</label><textarea value={paste} onChange={(e) => setPaste(e.target.value)} /></div>
        <button type="button" className="btn" onClick={() => { const p = parseFaqs(paste); setFaqs([...faqs, ...p]); setStatus(`${p.length} FAQs add hue`); if (p.length) setPaste(""); }}>⚡ Parse & Add FAQs</button>
        {faqs.map((q, i) => (
          <div key={i}>
            {(["question", "answer"] as const).map((k) => <div className="field" key={k}><label>{k === "question" ? `Question ${i + 1}` : "Answer"}</label><textarea value={q[k]} onChange={(e) => setFaqs(faqs.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} /></div>)}
            <button type="button" className="btn" onClick={() => setFaqs(faqs.filter((_, j) => j !== i))}>Remove FAQ</button>
          </div>
        ))}
        <p><button type="button" className="btn" onClick={() => setFaqs([...faqs, { question: "", answer: "" }])}>+ Add FAQ</button></p>
      </div>

      <div hidden={tab !== "Open Graph"}>
        {field("OG Title", "ogTitle")}
        {field("OG Description", "ogDescription", true)}
        <ImageDrop label="OG Image" value={f.ogImage} onChange={(v) => set("ogImage", v)} onError={setStatus} />
        <div className="wa-preview">
          {(f.ogImage || f.cover) && <img src={f.ogImage || f.cover} alt="" style={{ width: "100%" }} />}
          <small>{host}</small><div><strong>{f.ogTitle || f.title || "Your Post Title"}</strong></div><div>{f.ogDescription || f.excerpt || "Your post description..."}</div>
        </div>
      </div>

      <div className="row-actions" style={{ marginTop: 24 }}>
        <button type="button" className="btn btn-gold" onClick={() => save(false)}>Publish</button>
        <button type="button" className="btn" onClick={() => save(true)}>Save draft</button>
        <span role="status">{status}</span>
      </div>
    </div>
  );
}
