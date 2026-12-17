import { EVENTS } from "@/lib/config";
import { bg } from "@/lib/bg";

export default function Events() {
  return (
    <section className="section" id="events">
      <span className="eyebrow">Events & Celebrations</span>
      <h2 className="section-title gold-text">Utsav Aur Samaroh</h2>
      <div className="events-grid">
        {EVENTS.map((e) => (
          <article key={e.title} className="event-card gold-border" style={{ background: bg(e.image, `${e.gradient}`) }}>
            <div className="date">{e.date} · {e.place}</div>
            <h3>{e.title}</h3>
            <p>{e.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
