"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const items = [
  {
    title: "Spiritual Devotion",
    text: "Bhajan, kirtan aur nitya seva ke madhyam se bhakti ko jeevan ka aadhar banana.",
    icon: <path d="M12 3c-2 4-6 5-6 10a6 6 0 0012 0c0-5-4-6-6-10z" />,
  },
  {
    title: "Humanity & Compassion",
    text: "Bhookhe ko bhojan, beemar ko sahara aur dukhi ko sahanubhuti.",
    icon: <path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" />,
  },
  {
    title: "Social Welfare",
    text: "Shiksha, swasthya aur aajeevika ke liye samudayik vikas ke prayas.",
    icon: <path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6" />,
  },
];

function TiltCard({ title, text, icon }: (typeof items)[number]) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="card gold-border"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <motion.div className="card-icon" style={{ transform: "translateZ(40px)" }} whileHover={{ rotate: 12, scale: 1.1 }}>
        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.2">
          {icon}
        </svg>
      </motion.div>
      <h3 style={{ transform: "translateZ(30px)" }}>{title}</h3>
      <p style={{ transform: "translateZ(20px)" }}>{text}</p>
    </motion.div>
  );
}

export default function Mission() {
  return (
    <section className="section" id="mission">
      <span className="eyebrow">Our Mission</span>
      <h2 className="section-title gold-text">Teen Dhara, Ek Sankalp</h2>
      <div className="cards">
        {items.map((it) => (
          <TiltCard key={it.title} {...it} />
        ))}
      </div>
    </section>
  );
}
