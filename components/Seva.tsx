"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { bg } from "@/lib/bg";

const places = [
  { title: "Prem Mandir, Vrindavan", image: "/images/prem-mandir.jpg", text: "Safed sangemarmar mein Radha Krishna aur Sita Ram ka bhavya dham." },
  { title: "Krishna Balaram Mandir (ISKCON), Vrindavan", image: "/images/m_Vrindavan_2_l_400_600.avif", text: "Kirtan aur bhakti se goonjta aangan." },
  { title: "Yamuna Nauka Vihar", image: "/images/yamuna-boats.jpg", text: "Naav mein baithkar pavitra nadi ke darshan." },
  { title: "Shri Krishna Janmabhoomi, Mathura", image: "/images/rath-dwar.jpg", text: "Bhagwan Shri Krishna ki janmasthali." },
  { title: "Shri Dwarkadhish Mandir aur Vishram Ghat, Mathura", image: "/images/if-you-love-to-be-with.jpg", text: "Darshan ke saath Yamuna ji ki aarti." },
  { title: "Shri Bankey Bihari Mandir, Vrindavan", image: "/images/Ornate Vrindavan Temple and Krishna Idol.png", text: "Thakur ji ke manmohak darshan." },
];
const gradient = "linear-gradient(135deg,#E87516,#581D17)";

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
    <section ref={wrap} className="seva-wrap yatra" id="yatra">
      <div className="seva-head">
        <span className="eyebrow">Mathura-Vrindavan ke Mandir aur Yamuna ji</span>
        <h2 className="section-title gold-text" style={{ marginBottom: 0 }}>Tirth Yatra</h2>
      </div>
      <div ref={track} className="seva-track">
        {places.map((s) => (
          <article key={s.title} className="seva-card">
            <div className="bg" style={{ background: s.image ? bg(s.image, gradient, "center") : gradient }} />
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
