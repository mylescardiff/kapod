import { SEGMENTS } from '../config.js';

export default function Segments() {
  return (
    <section className="section" id="segments">
      <h2 className="burst">Segments</h2>
      <div className="segments">
        {SEGMENTS.map((s) => (
          <article key={s.id} className={`panel segment${s.dark ? ' segment--dark' : ''}`}>
            <span className={`badge badge--${s.id}`}>{s.badge}</span>
            <img src={s.logo} alt={s.name} width={s.width} height={s.height} loading="lazy" />
            <p>{s.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
