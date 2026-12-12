const LINKS = [
  ['#episodes', 'Episodes'],
  ['#segments', 'Segments'],
  ['#hosts', 'Hosts'],
  ['#follow', 'Follow'],
];

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label="KaPod! home">
        <img src="/img/favicon-192.png" alt="" width="40" height="40" />
        <span>KaPod!</span>
      </a>
      <nav aria-label="Sections">
        <ul>
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
