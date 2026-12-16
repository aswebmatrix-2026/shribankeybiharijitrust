"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { GALLERY } from "@/lib/config";

export default function Gallery() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".g-item").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power4.inOut",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section" id="gallery" ref={root}>
      <span className="eyebrow">Gallery</span>
      <h2 className="section-title gold-text">Jhalak Seva Ki</h2>
      <div className="gallery">
        {GALLERY.map((g, i) => (
          <figure key={i} className={`g-item ${g.size}`} onClick={() => setOpen(i)}>
            <div className="bg" style={{ background: g.gradient, position: "absolute", inset: 0 }} />
          </figure>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <div className="bg" style={{ background: GALLERY[open].gradient }} />
        </div>
      )}
    </section>
  );
}
