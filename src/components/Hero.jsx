export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <img className="hero__logo" src="/img/kapod-logo.png" alt="KaPod!" width="720" height="720" />
        <p className="hero__tag">Movies. Shows. Books. Games.</p>
        <p className="hero__sub">
          Age brings wisdom. <em>Allegedly.</em>
        </p>
        <div className="hero__cta">
          <a
            className="btn btn--yellow"
            href="https://www.youtube.com/@kapodshow?sub_confirmation=1"
            target="_blank"
            rel="noopener"
          >
            Subscribe on YouTube
          </a>
          <a className="btn btn--ghost" href="#episodes">
            Latest episodes
          </a>
        </div>
      </div>
    </section>
  );
}
