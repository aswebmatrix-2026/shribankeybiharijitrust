"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function About() {
  const inner = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(inner.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: { trigger: inner.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from(text.current!.children, {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1,
        scrollTrigger: { trigger: text.current, start: "top 75%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="section" id="about">
      <div className="about">
        <div className="about-visual">
          <div className="inner" ref={inner} />
        </div>
        <div ref={text}>
          <span className="eyebrow">About The Trust</span>
          <h2 className="section-title gold-text">Faith in Every Heart.<br />Service in Every Action.</h2>
          <p className="lead">
            Shri Bankey Bihari Trust Vrindavan ki pavan bhoomi se prerit hokar seva ka sandesh failata hai.
            Hamara uddeshya hai bhakti ko karm mein utarna, aur har zarooratmand tak karuna pahunchana.
          </p>
          <p className="lead" style={{ marginTop: 16 }}>
            Hamare mulya: Seva, Satya, Samarpan aur Samanta. Har daan, har sahyog, ek naye jeevan ki shuruat ban sakta hai.
          </p>
        </div>
      </div>
    </section>
  );
}
