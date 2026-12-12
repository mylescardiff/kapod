import { useState } from 'react';
import episodes from '../data/episodes.json';

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const thumb = (id, size = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`;

function Player({ episode, playing, onPlay }) {
  if (playing) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${episode.id}?autoplay=1&rel=0`}
          title={episode.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }
  // Show a thumbnail until clicked: faster page loads, no YouTube cookies up front.
  return (
    <button className="video video--poster" onClick={onPlay} aria-label={`Play: ${episode.title}`}>
      <img src={thumb(episode.id, 'maxresdefault')} onError={(e) => (e.currentTarget.src = thumb(episode.id))} alt="" />
      <span className="play" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </button>
  );
}

function Tag({ segment }) {
  if (!segment) return null;
  return <span className={`tag tag--${segment.id}`}>{segment.name}</span>;
}

export default function Episodes() {
  const [current, setCurrent] = useState(episodes[0]);
  const [playing, setPlaying] = useState(false);

  const choose = (ep) => {
    setCurrent(ep);
    setPlaying(true);
    document.getElementById('episodes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section" id="episodes">
      <h2 className="burst">Latest Episodes</h2>

      {current ? (
        <>
          <article className="panel featured">
            <Player episode={current} playing={playing} onPlay={() => setPlaying(true)} />
            <div className="featured__info">
              <Tag segment={current.segment} />
              <h3>{current.title}</h3>
              <time dateTime={current.published}>{dateFmt.format(new Date(current.published))}</time>
              {current.description && <p>{current.description}</p>}
            </div>
          </article>

          <ul className="grid">
            {episodes
              .filter((ep) => ep.id !== current.id)
              .map((ep) => (
                <li key={ep.id}>
                  <button className="card" onClick={() => choose(ep)}>
                    <span className="card__thumb">
                      <img src={thumb(ep.id, 'mqdefault')} alt="" loading="lazy" width="320" height="180" />
                    </span>
                    <span className="card__body">
                      <Tag segment={ep.segment} />
                      <span className="card__title">{ep.title}</span>
                      <time dateTime={ep.published}>{dateFmt.format(new Date(ep.published))}</time>
                    </span>
                  </button>
                </li>
              ))}
          </ul>
        </>
      ) : (
        <p className="center">New episodes are on the way.</p>
      )}

      <p className="center">
        <a className="btn btn--red" href="https://www.youtube.com/@kapodshow/videos" target="_blank" rel="noopener">
          All episodes on YouTube
        </a>
      </p>
    </section>
  );
}
