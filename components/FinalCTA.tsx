"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function FinalCTA() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".final-inner > *", {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 60%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="final" ref={root}>
      <div className="final-inner">
        <p className="hindi hindi-big gold-text">सेवा ही सबसे बड़ा धर्म है</p>
        <h2 className="section-title" style={{ fontSize: "clamp(1.4rem,3vw,2.2rem)" }}>Walk with Faith. Serve with Love.</h2>
        <a href="#donate" className="btn btn-gold" style={{ marginTop: 30 }}>Become Part of Our Journey</a>
      </div>
    </section>
  );
}
