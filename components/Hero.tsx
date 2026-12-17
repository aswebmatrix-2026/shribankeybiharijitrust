"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

function SplitChars({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className="hero-char" style={{ display: "inline-block", whiteSpace: "pre" }}>
          {c}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-om", { opacity: 0, letterSpacing: "0.8em", duration: 1.6 })
        .from(".hero-hi .hero-word", { yPercent: 110, opacity: 0, stagger: 0.25, duration: 1.4 }, "-=1")
        .from(".hero-title .hero-char", { yPercent: 110, opacity: 0, stagger: 0.035, duration: 1.1 }, "-=0.9")
        .from(".hero-sub, .hero-cta > *", { opacity: 0, y: 24, stagger: 0.15, duration: 1 }, "-=0.6")
        .from(".hero-scroll", { opacity: 0, duration: 1 }, "-=0.4");
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={section} className="hero" onMouseMove={handleMove}>
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-glow" />
      <div className="hero-content">
        <p className="hero-om" style={{marginTop: "calc(20vh - 50px)"}}>॥ राधे राधे ॥</p>
        <h1 className="hero-hi hindi-title hero-title-hi">
          <span className="hero-word" style={{ display: "inline-block" }}>राधे</span>{" "}
          <span className="hero-word" style={{ display: "inline-block" }}>राधे</span>
        </h1>
        {/* <h3 className="hero-title gold-text">
          <SplitChars text="DIVINE DEVOTION." />
          <br />
          <SplitChars text="TIMELESS SERVICE." />
        </h3> */}
        <p className="hero-sub">Serving humanity through devotion, compassion and selfless service.</p>
        <div className="hero-cta">
          <a href="#mission" className="btn btn-gold">Discover Our Mission</a>
          <a href="#donate" className="btn btn-ghost">Join Our Seva</a>
        </div>
      </div>
      <div className="hero-scroll" />
    </section>
  );
}
