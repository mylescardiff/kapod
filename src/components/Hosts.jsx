import { HOSTS } from '../config.js';

export default function Hosts() {
  return (
    <section className="section" id="hosts">
      <h2 className="burst">The Hosts</h2>
      <ul className="hosts">
        {HOSTS.map((h) => (
          <li key={h.name} className={`host host--${h.color}`}>
            {h.avatar ? (
              <img className="host__avatar" src={h.avatar} alt={`Pixel-art portrait of ${h.name}`} width="480" height="480" loading="lazy" />
            ) : (
              <span className="host__initial" aria-hidden="true">
                {h.name[0]}
              </span>
            )}
            <span className="host__name">{h.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
