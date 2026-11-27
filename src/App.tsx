import { useEffect, useState } from 'react';

const links = {
  instagram: 'https://instagram.com/asram.wav',
  spotify: 'https://open.spotify.com/artist/5gWOm9zrxsWcpBF6yQnG4H',
  apple: 'https://music.apple.com/nl/artist/a$ram/1770825613',
  youtube: 'https://www.youtube.com/channel/UCUOI5zP4IG-_tA1rLpus6Xg',
  spectralApple: 'https://music.apple.com/nl/album/spectral-single/6838803105?l=en-GB',
  spectralFilm: 'https://youtu.be/OPJqh2xhqdQ',
};

function App() {
  const [entered, setEntered] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [prelude, setPrelude] = useState(true);
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [coverLoaded, setCoverLoaded] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('portal-open', !entered);
    return () => document.body.classList.remove('portal-open');
  }, [entered]);

  useEffect(() => {
    const timer = window.setTimeout(() => setPrelude(false), 6900);
    return () => window.clearTimeout(timer);
  }, []);

  const enterWorld = () => {
    setLeaving(true);
    window.setTimeout(() => setEntered(true), 1250);
  };

  return (
    <main>
      {prelude && (
        <section className='prelude' aria-label='A$RAM cinematic introduction'>
          <div className='prelude-noise' />
          <div className='prelude-sequence' aria-hidden='true'>
            <div className='prelude-card prelude-card-1'><small>SIGNAL / 000</small><strong>DO YOU<br />REMEMBER?</strong></div>
            <div className='prelude-card prelude-card-2'><span>2020</span><em>FIRST SIGNAL</em></div>
            <div className='prelude-card prelude-card-3'><strong>MON$TER</strong><span>RST</span></div>
            <div className='prelude-card prelude-card-4'><small>ARCHIVE / LOST / FOUND</small><strong>OLD<br /><i>ME</i></strong></div>
            <div className='prelude-card prelude-card-5'><span>7 YEARS</span><strong>TOO<br />LATE.</strong></div>
            <div className='prelude-card prelude-card-6'><strong>DANSE<br /><i>FINAL.</i></strong><small>THE LAST DANCE IN FRENCH</small></div>
            <div className='prelude-card prelude-card-7'><span>ARCHIVES CLOSED</span><strong>A NEW<br /><i>SPECTRUM.</i></strong></div>
            <div className='prelude-card prelude-card-8'><small>SIGNAL / 002</small><strong>A$RAM</strong><span>SPECTRAL / MMXXVI</span></div>
          </div>
          <button className='prelude-skip' onClick={() => setPrelude(false)}>SKIP ↘</button>
        </section>
      )}
      {!entered && !prelude && (
        <section className={`portal ${leaving ? 'portal-leaving' : ''}`} aria-label="A$RAM World entrance">
          <div className="portal-aura" />
          <div className="portal-grid" />
          <div className="portal-noise" />
          <div className="portal-shutter shutter-one" />
          <div className="portal-shutter shutter-two" />
          <div className="portal-meta meta-top"><span>A$RAM / WORLD</span><span>MMXXVI</span></div>
          <div className="portal-meta meta-side">SIGNAL 002 — SPECTRAL</div>
          <div className="portal-status"><span>ARCHIVES CLOSED</span><span className="status-year">27.11.2026</span><span>SPECTRAL / OUT NOW</span></div>
          <div className="portal-wordmark" aria-label="A$RAM">
            <span className="word word-a">A</span><span className="word word-dollar">$</span><span className="word word-ram">RAM</span>
          </div>
          <div className="portal-ghost" aria-hidden="true">A$RAM</div>
          <div className="portal-statement"><span>ARCHIVES</span><span>CLOSED.</span><em>a new spectrum unfolds.</em></div>
          <button className="portal-enter" onClick={enterWorld} aria-label="Enter A$RAM World"><span className="enter-label">ENTER</span><span className="enter-line" /><span className="enter-arrow">↘</span></button>
          <div className="portal-count">01<span>/</span>∞</div>
        </section>
      )}

      <div className={`site-shell ${entered ? 'site-live' : ''}`}>
        <nav className="nav"><a href="#top" className="mark">A$RAM</a><div className="nav-center">WORLD / 2026</div><div className="navlinks"><a href="#music">MUSIC</a><a href="#archive">ARCHIVE</a><a href="#world">FILM</a></div></nav>

        <section id="top" className="hero spectral-hero">
          <div className="hero-field" />
          <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
          <div className="hero-vertical">A$RAM WORLD — SIGNAL 002</div>
          <div className="spectral-hero-layout">
            <div className="spectral-hero-copy">
              <p className="eyebrow">A$RAM / NEW RELEASE / 27.11.2026</p>
              <h1>SPECTRAL</h1>
              <p className="manifesto">archives closed.<br /><i>a new spectrum unfolds.</i></p>
              <p className="spectral-status">OUT NOW — THREE TRACKS. ONE UNIVERSE.</p>
              <div className="spectral-actions">
                <a href="#music">LISTEN ↓</a>
                <a href="#world">WATCH THE FILM ↓</a>
              </div>
            </div>
            <div className={`spectral-art ${coverLoaded ? 'art-loaded' : ''}`}>
              <span className="spectral-art-fallback" aria-hidden="true">SPECTRAL<span>●</span></span>
              <img src="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/08/ec/ff/08ecff61-36b2-0ff4-af25-5efec1465e9f/artwork.jpg/1200x1200bb.jpg" alt="SPECTRAL cover artwork by A$RAM" width="1200" height="1200" onLoad={() => setCoverLoaded(true)} onError={event => { event.currentTarget.hidden = true; }} />
            </div>
          </div>
          <div className="hero-ticker"><div>SPECTRAL — SPECTRUM I — SPECTRUM II — SPECTRUM III — SPECTRAL — SPECTRUM I — SPECTRUM II — SPECTRUM III —</div></div>
        </section>

        <section id="music" className="spectral-release">
          <div className="spectral-release-meta"><span>01 / CURRENT SIGNAL</span><span>27.11.2026 / 3 TRACKS</span></div>
          <p className="kicker">THE NEW SPECTRUM</p>
          <h2>SPECTRAL</h2>
          <p className="lead">Three tracks. One universe.</p>
          <ol className="spectral-tracks">
            <li><span>01</span><strong>SPECTRUM I</strong><span className="track-duration">2:36</span></li>
            <li><span>02</span><strong>SPECTRUM II</strong><a href="#world">OFFICIAL FILM ↘</a><span className="track-duration">2:41</span></li>
            <li><span>03</span><strong>SPECTRUM III</strong><span className="track-duration">2:39</span></li>
          </ol>
          <div className="spectral-actions">
            <a href={links.spotify} target="_blank" rel="noreferrer">SPOTIFY ↗</a>
            <a href={links.spectralApple} target="_blank" rel="noreferrer">APPLE MUSIC ↗</a>
          </div>
          <p className="spectral-note">HEADPHONES RECOMMENDED.</p>
        </section>

        <section id="world" className="spectral-film">
          <div className="spectral-release-meta"><span>02 / OFFICIAL MUSIC VIDEO</span><span>27.11.2026</span></div>
          <p className="kicker">A$RAM / SPECTRAL</p>
          <h2>SPECTRUM II</h2>
          <div className="spectral-film-frame">
            {filmPlaying ? (
              <iframe src="https://www.youtube-nocookie.com/embed/OPJqh2xhqdQ?autoplay=1&rel=0" title="A$RAM — SPECTRUM II (Official Music Video)" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            ) : (
              <button type="button" className="spectral-film-play" onClick={() => setFilmPlaying(true)} aria-label="Play SPECTRUM II official music video"><span className="spectral-play-icon" aria-hidden="true">▶</span><span>PLAY THE FILM</span><small>OFFICIAL MUSIC VIDEO / SPECTRUM II</small></button>
            )}
          </div>
          <div className="spectral-actions"><a href={links.spectralFilm} target="_blank" rel="noreferrer">WATCH ON YOUTUBE ↗</a></div>
          <p className="spectral-note">For the full spatial audio experience, headphones are highly recommended.</p>
        </section>

        <section id="archive" className="intermission" aria-label="Transition to archive"><div className="intermission-small">03 / ARCHIVES CLOSED</div><div className="intermission-big"><span>WHAT</span><span>ONCE</span><span>WAS.</span></div></section>

        <section id="danse-final" className="current release-panel">
          <div className="release-number">03</div>
          <div className="release-meta"><span>ARCHIVE SIGNAL</span><span>FRENCH / FINAL</span><span>2026</span></div>
          <div className="release-main"><p className="kicker">THE LAST DANCE IN FRENCH</p><h2>Danse<br /><i>final.</i></h2><p className="lead">A message heard too late.<br />Seven years folded into three minutes.</p><div className="actions"><a href={links.spotify} target="_blank" rel="noreferrer">LISTEN / SPOTIFY ↗</a><a href={links.apple} target="_blank" rel="noreferrer">APPLE MUSIC ↗</a></div></div>
          <div className="release-quote">“Le silence revient.<br />Mais cette fois<br />il ne me fait plus peur.”</div>
        </section>

        <section id="old-me" className="archive">
          <div className="archive-index"><span>04 / MONUMENT</span><span>MADE THEN — RESTORED NOW</span></div>
          <div className="archive-title"><span className="old">OLD</span><span className="me">ME</span></div>
          <p className="archive-thesis">Not rewritten.<br />Not modernized.<br /><i>Preserved.</i></p>
          <ol><li><span>01</span>DE(PRESSED)</li><li><span>02</span>IN(JUSTICE)</li><li><span>03</span>INTER(LUDE)</li><li><span>04</span>GREEN(PLUG)</li><li><span>05</span>OVER(VIEW)</li><li><span>06</span>SECRET(MOVE)</li></ol>
          <div className="archive-seal"><span>ARCHIVE</span><b>6</b><span>RECORDS</span></div>
        </section>

        <section className="current release-panel" aria-label="PILLS project archive">
          <div className="release-number">05</div>
          <div className="release-meta"><span>ARCHIVE / PILLS</span><span>EXPERIMENTAL COMPOUND</span><span>VOL. 1—2</span></div>
          <div className="release-main"><p className="kicker">NOT A CURE. JUST A TRANSITION.</p><h2>PILLS</h2><p className="lead">01 — WEIRD AS DUCK<br />02 — WILD</p></div>
          <div className="release-quote">HANDLE WITH CARE.<br />A$RAM / 2026</div>
        </section>

        <section className="fragments"><div className="chapter-no">06 / A$RAM</div><blockquote><span>Music was</span><span>the beginning.</span><em>I’m evolving.</em></blockquote><div className="socials"><a href={links.instagram} target="_blank" rel="noreferrer"><small>01</small> INSTAGRAM ↗</a><a href={links.spotify} target="_blank" rel="noreferrer"><small>02</small> SPOTIFY ↗</a><a href={links.apple} target="_blank" rel="noreferrer"><small>03</small> APPLE MUSIC ↗</a><a href={links.youtube} target="_blank" rel="noreferrer"><small>04</small> YOUTUBE ↗</a></div></section>
        <footer><span>A$RAM © 2026</span><span>ARCHIVES CLOSED / A NEW SPECTRUM UNFOLDS</span><span>∞</span></footer>
      </div>
    </main>
  );
}

export default App;
