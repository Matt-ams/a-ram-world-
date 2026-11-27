import { useEffect, useRef, useState } from 'react';

const links = {
  instagram: 'https://instagram.com/asram.wav',
  spotify: 'https://open.spotify.com/artist/5gWOm9zrxsWcpBF6yQnG4H',
  apple: 'https://music.apple.com/nl/artist/a$ram/1770825613',
  youtube: 'https://www.youtube.com/channel/UCUOI5zP4IG-_tA1rLpus6Xg',
  album: 'https://music.apple.com/nl/album/spectral-single/6838803105?l=en-GB',
  film: 'https://youtu.be/OPJqh2xhqdQ',
};
const cover = 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/08/ec/ff/08ecff61-36b2-0ff4-af25-5efec1465e9f/artwork.jpg/1200x1200bb.jpg';
const tracks = [
  { roman: 'I', duration: '2:36', url: 'https://music.apple.com/nl/album/spectrum-i/6838803105?i=6838803106&l=en-GB' },
  { roman: 'II', duration: '2:41', url: 'https://music.apple.com/nl/album/spectrum-ii/6838803105?i=6838803108&l=en-GB' },
  { roman: 'III', duration: '2:39', url: 'https://music.apple.com/nl/album/spectrum-iii/6838803105?i=6838803109&l=en-GB' },
];

function App() {
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);
  const [active, setActive] = useState('top');
  const filmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-20% 0px -55% 0px' });
    ['top', 'music', 'world', 'archive'].forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (filmPlaying) filmRef.current?.focus();
  }, [filmPlaying]);

  return (
    <>
      <a className="skip" href="#music">Skip to music</a>
      <header className="nav">
        <a href="#top" className="mark" aria-label="A$RAM home">A$RAM<span className="mark-dot">.</span></a>
        <span className="nav-label">WORLD <span>/</span> 002</span>
        <nav aria-label="Main navigation">
          <a href="#music" aria-current={active === 'music' ? 'location' : undefined}>MUSIC</a>
          <a href="#world" aria-current={active === 'world' ? 'location' : undefined}>FILM</a>
          <a href="#archive" aria-current={active === 'archive' ? 'location' : undefined}>ARCHIVE</a>
        </nav>
      </header>

      <main>
        <section id="top" className="hero">
          <div className="hero-atmosphere" aria-hidden="true" />
          <div className="hero-glass" aria-hidden="true" />
          <div className="hero-index"><span>INDEPENDENT ARTIST / MMXXVI</span><span className="signal"><i /> SIGNAL 002 — LIVE</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="line" /> THE NEW CHAPTER</p>
              <h1 className="chrome">SPECTRAL<span>.</span></h1>
              <p className="hero-manifesto">archives closed.<br /><em>a new spectrum unfolds.</em></p>
              <div className="hero-release"><span className="signal"><i /> OUT NOW</span><span>27.11.2026</span><span>03 TRACKS</span></div>
              <div className="buttons">
                <a className="button primary" href="#music">LISTEN NOW <span>↘</span></a>
                <a className="button secondary" href="#world">WATCH THE FILM <span>↘</span></a>
              </div>
            </div>
            <figure className="artwork">
              <div className="art-frame">
                {!coverFailed ? <img src={cover} alt="SPECTRAL — a prismatic figure seated in a red armchair" width="1200" height="1200" fetchPriority="high" onError={() => setCoverFailed(true)} /> : <div className="cover-fallback"><span>●</span><strong>SPECTRAL</strong><small>A$RAM / 2026</small></div>}
              </div>
              <figcaption><span>FIG. 01 — SPECTRAL</span><span>OFFICIAL ARTWORK</span></figcaption>
            </figure>
          </div>
          <div className="hero-bottom"><span>THREE TRACKS. ONE UNIVERSE.</span><a href="#music">DESCEND <b>↓</b></a></div>
        </section>

        <section id="music" className="music chapter">
          <div className="chapter-label"><span>01 / THE RECORD</span><span>27 NOV 2026</span></div>
          <div className="record-grid">
            <div className="record-copy">
              <p className="eyebrow"><span className="line" /> NOW AVAILABLE</p>
              <h2>Three tracks.<br /><em>One universe.</em></h2>
              <p className="quiet">SPECTRAL / A$RAM<br />ALTERNATIVE · 2026</p>
              <div className="buttons"><a className="button primary" href={links.album} target="_blank" rel="noreferrer">APPLE MUSIC <span>↗</span></a><a className="button secondary" href={links.spotify} target="_blank" rel="noreferrer">SPOTIFY <span>↗</span></a></div>
            </div>
            <div>
              <ol className="tracks">
                {tracks.map((track, i) => <li key={track.roman}><a href={track.url} target="_blank" rel="noreferrer"><span className="track-index">0{i + 1}</span><span className="track-name">SPECTRUM <em>{track.roman}</em></span><span className="track-time">{track.duration}</span><span className="track-arrow" aria-hidden="true">↗</span></a></li>)}
              </ol>
              <p className="record-note"><span>◉</span> HEADPHONES RECOMMENDED.</p>
            </div>
          </div>
        </section>

        <section id="world" className="cinema chapter">
          <div className="chapter-label"><span>02 / THE FILM</span><span>OFFICIAL MUSIC VIDEO</span></div>
          <div className="cinema-heading"><div><p className="eyebrow"><span className="line" /> A$RAM PRESENTS</p><h2>SPECTRUM <em>II.</em></h2></div><p className="quiet">A FILM BY A$RAM<br />SPECTRAL / MMXXVI</p></div>
          <div className="cinema-frame" ref={filmRef} tabIndex={-1}>
            {filmPlaying ? <iframe src="https://www.youtube-nocookie.com/embed/OPJqh2xhqdQ?autoplay=1&rel=0" title="A$RAM — SPECTRUM II official music video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> : <button className="film-poster" onClick={() => setFilmPlaying(true)} aria-label="Play SPECTRUM II official music video"><span className="film-image" aria-hidden="true" /><span className="film-shade" aria-hidden="true" /><span className="film-poster-meta">A$RAM / SPECTRAL <span>● REC</span></span><span className="play-circle">▶</span><span className="film-poster-title">PLAY THE FILM</span></button>}
          </div>
          <div className="cinema-bottom"><p>For the full spatial audio experience,<br />headphones are highly recommended.</p><a className="button secondary" href={links.film} target="_blank" rel="noreferrer">WATCH ON YOUTUBE <span>↗</span></a></div>
        </section>

        <section id="archive" className="archive chapter">
          <div className="chapter-label"><span>03 / THE ARCHIVES</span><span>BEFORE SPECTRAL</span></div>
          <div className="archive-intro"><h2>What once<br /><em>was.</em></h2><p>Not rewritten.<br />Not modernized.<br />Preserved.</p></div>
          <div className="archive-grid">
            <article className="archive-card danse"><span className="quiet">01 / FRENCH — FINAL</span><h3>Danse<br /><em>final.</em></h3><p>A message heard too late.<br />Seven years folded into three minutes.</p><a href={links.spotify} target="_blank" rel="noreferrer">ARTIST / SPOTIFY ↗</a></article>
            <article className="archive-card old"><span className="quiet">02 / SIX RECORDS</span><h3>OLD <em>ME.</em></h3><ol>{['DE(PRESSED)','IN(JUSTICE)','INTER(LUDE)','GREEN(PLUG)','OVER(VIEW)','SECRET(MOVE)'].map((title,i) => <li key={title}><span>0{i+1}</span>{title}</li>)}</ol></article>
            <article className="archive-card pills"><span className="quiet">03 / EXPERIMENTAL COMPOUND</span><h3>PILLS.</h3><p>Not a cure. Just a transition.</p><ol><li><span>01</span>WEIRD AS DUCK</li><li><span>02</span>WILD</li></ol></article>
          </div>
          <p className="archive-end">THE NEXT FORM IS NOT AN ARCHIVE.</p>
        </section>
        <section className="closing chapter">
          <p className="eyebrow"><span className="line" /> A$RAM / WORLD</p>
          <h2>Music was<br />the beginning.<br /><em>I’m evolving.</em></h2>
          <div className="socials">{Object.entries({ Instagram:links.instagram, Spotify:links.spotify, 'Apple Music':links.apple, YouTube:links.youtube }).map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}<span>↗</span></a>)}</div>
        </section>
      </main>
      <footer><span>A$RAM © 2026</span><span>ARCHIVES CLOSED / A NEW SPECTRUM UNFOLDS</span><a href="#top">BACK TO TOP ↑</a></footer>
    </>
  );
}

export default App;
