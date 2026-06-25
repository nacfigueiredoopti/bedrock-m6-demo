import { useState, useEffect, useRef } from 'react'
import { navItems, channels, hero, liveNow, rows, channelColors } from './data.js'

// Resolve an item's artwork: prefer a locally-supplied licensed asset
// (item.img → a file you drop in /public), otherwise fall back to a stable
// openly-licensed placeholder photo seeded by the item id.
const art = (item, w = 640, h = 360) =>
  item.img || `https://picsum.photos/seed/m6-${item.id || item.ch}/${w}/${h}`

/* ---------- M6+ wordmark (original SVG recreation for the mockup) ---------- */
function Logo() {
  return (
    <a className="logo" href="#" aria-label="Accueil M6+">
      <svg className="logo__svg" viewBox="0 0 92 40" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="m6grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff2d7e" />
            <stop offset="1" stopColor="#7b2ff7" />
          </linearGradient>
        </defs>
        <text x="0" y="32" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900"
          fontSize="38" letterSpacing="-2" fill="url(#m6grad)">M6</text>
        <rect x="64" y="6" width="26" height="26" rx="7" fill="url(#m6grad)" />
        <path d="M77 12v14M70 19h14" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </a>
  )
}

function Header({ onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('Accueil')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        <Logo />
        <nav className="nav">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`nav__link ${active === item.label ? 'nav__link--active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setActive(item.label)
              }}
            >
              {item.live && <span className="nav__live-dot" />}
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <button className="icon-btn" aria-label="Rechercher" onClick={onSearch}>
            <SearchIcon />
          </button>
          <button className="btn btn--primary">S'abonner à MAX</button>
          <button className="avatar" aria-label="Mon compte">N</button>
        </div>
      </div>
    </header>
  )
}

function SearchOverlay({ open, onClose }) {
  if (!open) return null
  const suggestions = ['Top Chef', 'Pékin Express', 'NCIS', 'Scènes de ménages', 'Les Marseillais', 'Capital']
  return (
    <div className="search" role="dialog" aria-label="Recherche">
      <div className="search__bar">
        <SearchIcon />
        <input autoFocus placeholder="Rechercher un programme, une chaîne…" />
        <button className="search__close" onClick={onClose} aria-label="Fermer">✕</button>
      </div>
      <div className="search__sugg">
        <span>Recherches populaires</span>
        <div className="search__chips">
          {suggestions.map((s) => (
            <button key={s} className="search__chip">{s}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: hero.gradient }}>
      <img className="hero__img" src={art({ id: 'hero-topchef' }, 1600, 900)} alt="" />
      <div className="hero__shade" />
      <div className="hero__content">
        <div className="hero__kicker">
          <span className="chbadge" style={{ background: channelColors[hero.channel] }}>{hero.channel}</span>
          <span>{hero.kicker}</span>
        </div>
        <h1 className="hero__title">{hero.title}</h1>
        <span className="hero__edition">{hero.edition}</span>
        <p className="hero__desc">{hero.description}</p>
        <ul className="hero__meta">
          {hero.free && <li className="hero__free">Gratuit</li>}
          {hero.meta.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <div className="hero__actions">
          <button className="btn btn--play"><PlayIcon /> Regarder</button>
          <button className="btn btn--ghost"><PlusIcon /> Ajouter à ma liste</button>
          <button className="btn btn--ghost btn--round" aria-label="Plus d'infos"><InfoIcon /></button>
        </div>
      </div>
    </section>
  )
}

function LiveStrip() {
  return (
    <section className="row row--live">
      <h2 className="row__title">
        <span className="live-tag">EN DIRECT</span> Les chaînes en ce moment
      </h2>
      <div className="live__track">
        {liveNow.map((l) => (
          <article key={l.ch} className="live-card" tabIndex={0}>
            <div className="live-card__thumb" style={{ backgroundImage: l.g }}>
              <img className="thumb__img" src={art(l, 560, 315)} alt="" loading="lazy" />
              <span className="chbadge" style={{ background: channelColors[l.ch] }}>{l.ch}</span>
              <span className="live-card__direct">● DIRECT</span>
              <button className="card__play" aria-label={`Regarder ${l.ch} en direct`}><PlayIcon /></button>
              <div className="card__progress"><span style={{ width: `${l.pct}%` }} /></div>
            </div>
            <div className="card__info">
              <h3 className="card__title">{l.prog}</h3>
              <span className="card__tag">{l.sub} · {l.start}–{l.end}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Card({ item, rank }) {
  return (
    <article className={`card ${rank ? 'card--ranked' : ''}`} tabIndex={0}>
      {rank && <span className="card__rank">{rank}</span>}
      <div className="card__media">
        <div className="card__thumb" style={{ backgroundImage: item.g }}>
          <img className="thumb__img" src={art(item)} alt="" loading="lazy" />
          <span className="chbadge chbadge--sm" style={{ background: channelColors[item.ch] }}>{item.ch}</span>
          {item.kind === 'replay' && <span className="card__kind">REPLAY</span>}
          {item.dur && <span className="card__dur">{item.dur}</span>}
          <button className="card__play" aria-label={`Lire ${item.title}`}><PlayIcon /></button>
          {typeof item.progress === 'number' && (
            <div className="card__progress"><span style={{ width: `${item.progress}%` }} /></div>
          )}
        </div>
      </div>
      <div className="card__info">
        <h3 className="card__title">{item.title}</h3>
        <span className="card__tag">{item.tag}</span>
      </div>
    </article>
  )
}

function Row({ title, items, ranked }) {
  const trackRef = useRef(null)
  const scrollBy = (dir) => {
    const el = trackRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  return (
    <section className="row">
      <h2 className="row__title">{title}</h2>
      <div className="row__wrap">
        <button className="row__arrow row__arrow--left" onClick={() => scrollBy(-1)} aria-label="Précédent">‹</button>
        <div className={`row__track ${ranked ? 'row__track--ranked' : ''}`} ref={trackRef}>
          {items.map((item, i) => (
            <Card key={item.id} item={item} rank={ranked ? i + 1 : null} />
          ))}
        </div>
        <button className="row__arrow row__arrow--right" onClick={() => scrollBy(1)} aria-label="Suivant">›</button>
      </div>
    </section>
  )
}

function ChannelBar() {
  return (
    <div className="channels">
      <span className="channels__label">Nos chaînes</span>
      <div className="channels__list">
        {channels.map((c) => (
          <button key={c.name} className="channels__pill" style={{ backgroundImage: c.g }}>
            {c.name}
          </button>
        ))}
      </div>
    </div>
  )
}

function Footer() {
  const cols = [
    { h: 'M6+', links: ['À propos de M6+', 'M6+ MAX', 'Programme TV', 'Aide & contact', 'Recrutement'] },
    { h: 'Le groupe M6', links: ['M6', 'W9', '6ter', 'Gulli', 'Téva', 'Paris Première'] },
    { h: 'Légal', links: ['Conditions générales', 'Confidentialité', 'Gestion des cookies', 'Mentions légales'] },
    { h: 'Suivez-nous', links: ['Facebook', 'Instagram', 'X', 'TikTok', 'YouTube'] },
  ]
  return (
    <footer className="footer">
      <div className="footer__cols">
        {cols.map((col) => (
          <div key={col.h} className="footer__col">
            <h4>{col.h}</h4>
            {col.links.map((l) => (
              <a key={l} href="#">{l}</a>
            ))}
          </div>
        ))}
      </div>
      <p className="footer__legal">
        Démonstration à but pédagogique — interface inspirée de M6+. Contenus et marques fictifs / non affiliés au Groupe M6.
      </p>
    </footer>
  )
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <div className="app">
      <Header onSearch={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main>
        <Hero />
        <ChannelBar />
        <LiveStrip />
        {rows.map((row) => (
          <Row key={row.title} {...row} />
        ))}
      </main>
      <Footer />
    </div>
  )
}

/* --- inline icons --- */
function PlayIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
}
function PlusIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" /></svg>
}
function InfoIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11 9h2V7h-2zm1 13a10 10 0 110-20 10 10 0 010 20zm-1-5h2v-6h-2z" /></svg>
}
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
    </svg>
  )
}
