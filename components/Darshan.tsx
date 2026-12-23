const photos = [
  ["govardhan-leela.jpg", "Govardhan Leela jhanki"],
  ["marble-dwar.jpg", "ISKCON Temple"],
  ["rath-dwar.jpg", "Shri Krishna Janmabhoomi darshan"],
  ["sandstone-temple.jpg", "Kirti Mandir, Barsana"],
  ["m_Vrindavan_4_l_417_600.avif", "Prem Mandir, Vrindavan"],
  ["singhasan.jpg", "Swarn singhasan darshan"],
  ["krishna-mural.jpg", "Krishna leela mural"],
  ["radha-krishna.jpg", "Radha Krishna shringar"],
  ["mandir-darshan.jpg", "Mandir darshan"],
  ["makhan-matki.jpg", "Makhan matki aur bansuri"],
];

export default function Darshan() {
  return (
    <section className="section" id="darshan">
      <span className="eyebrow">Darshan</span>
      <h2 className="section-title gold-text">Divya Jhalak</h2>
      <div className="darshan">
        {photos.map(([file, label]) => (
          <figure key={file}>
            <a href={`/images/${file}`} target="_blank" rel="noreferrer">
              <img src={`/images/${file}`} alt={label} loading="lazy" />
            </a>
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="stay">
        <a href="/images/building-concept.jpg" target="_blank" rel="noreferrer">
          <img src="/images/building-concept.jpg" alt="Radhe Krishna Aashram Hotel ka design" loading="lazy" />
        </a>
        <h3 className="gold-text">Radhe Krishna Aashram Hotel</h3>
        <p>Building design</p>
      </div>
    </section>
  );
}
