import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Episodes from './components/Episodes.jsx';
import Segments from './components/Segments.jsx';
import Hosts from './components/Hosts.jsx';
import Follow from './components/Follow.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <section className="about">
          <div className="caption">
            <p>
              Join <strong>Cam</strong>, <strong>Adam</strong>, and <strong>Myles</strong> on KaPod! as they
              talk movies, shows, books, and games—with a particular obsession for{' '}
              <span className="hl hl--blue">Star Wars</span>, <span className="hl hl--yellow">comic books</span>,
              and <span className="hl hl--red">Stephen King</span>.
            </p>
            <p>Weekly trivia puts their nerd knowledge to the test.</p>
          </div>
        </section>
        <Episodes />
        <Segments />
        <Hosts />
        <Follow />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} KaPod! · Cam, Adam &amp; Myles · @kapodshow</p>
      </footer>
    </>
  );
}
