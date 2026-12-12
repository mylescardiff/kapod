import { SOCIALS } from '../config.js';

const ICONS = {
  youtube: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
      <path d="M10 9l5 3-5 3z" fill="#fff" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M13.2 21v-7h2.3l.4-2.8h-2.7V9.5c0-.8.3-1.4 1.4-1.4H16V5.6c-.3 0-1.1-.1-2-.1-2 0-3.5 1.2-3.5 3.5v2.2H8.2V14h2.3v7z"
        fill="#fff"
      />
    </svg>
  ),
  threads: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <text x="12" y="18.5" textAnchor="middle" fontFamily="Archivo, Arial, sans-serif" fontWeight="800" fontSize="20" fill="currentColor">
        @
      </text>
    </svg>
  ),
};

export default function Follow() {
  return (
    <section className="section follow" id="follow">
      <h2 className="burst">Follow the Show</h2>
      <ul className="socials">
        {SOCIALS.map((s) => (
          <li key={s.id}>
            <a className={`social social--${s.id}`} href={s.href} target="_blank" rel="noopener">
              {ICONS[s.id]}
              <span>{s.label}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="handle">@kapodshow everywhere</p>
    </section>
  );
}
