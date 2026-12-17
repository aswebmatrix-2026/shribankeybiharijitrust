"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { bg } from "@/lib/bg";

const sevas = [
  { title: "Annadan Seva", image: "/images/seva-annadan.jpg", text: "Nitya garam bhojan vitran.", gradient: "linear-gradient(135deg,#E87516,#581D17)" },
  { title: "Educational Support", image: "/images/seva-education.jpg", text: "Garib bachchon ke liye shiksha.", gradient: "linear-gradient(135deg,#D4AF37,#A77B28)" },
  { title: "Medical Assistance", image: "/images/seva-medical.jpg", text: "Muft health camps aur davaiyan.", gradient: "linear-gradient(135deg,#B94C13,#211713)" },
  { title: "Community Welfare", image: "/images/seva-welfare.jpg", text: "Vastra, kambal aur rahat samagri.", gradient: "linear-gradient(135deg,#581D17,#D4AF37)" },
  { title: "Spiritual Activities", image: "/images/seva-spiritual.jpg", text: "Kirtan, katha aur satsang.", gradient: "linear-gradient(135deg,#A77B28,#E87516)" },
];

export default function Seva() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const distance = () => track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => "+=" + distance(),
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      gsap.utils.toArray<HTMLElement>(".seva-card .bg").forEach((bg) => {
        gsap.from(bg, {
          scale: 1.3,
          scrollTrigger: { trigger: bg, start: "left 90%", end: "left 20%", scrub: true },
        });
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className="seva-wrap" id="seva">
      <div className="seva-head">
        <span className="eyebrow">Our Seva</span>
        <h2 className="section-title gold-text" style={{ marginBottom: 0 }}>Seva Ke Panch Rang</h2>
      </div>
      <div ref={track} className="seva-track">
        {sevas.map((s) => (
          <article key={s.title} className="seva-card">
            <div className="bg" style={{ background: bg(s.image, s.gradient, "center 20%") }} />
            <div className="label">
              <h3 className="gold-text">{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
