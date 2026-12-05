import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { PERSON } from './content'
import { setLang, useLang } from './i18n'
import { KIT_LINKS, KIT_PHOTO, kitFor, type KitRows, type KitStat } from './media-kit-dados'
import CopyEmail from './CopyEmail'
import { prefersReducedMotion } from './lib/motion'
import { closePlate } from './lib/route'

// Página do media kit (#/media-kit): por cima do Início, como as páginas das placas, com scroll próprio.
export default function MediaKit() {
  const lang = useLang()
  const K = kitFor(lang)
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(root, { opacity: 0, duration: 0.45, ease: 'power2.out' })
      gsap.from('.mk-head .mk-reveal', { y: 24, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.1 })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePlate()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Secções e barras aparecem quando entram no ecrã.
  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return
    const els = scroller.querySelectorAll<HTMLElement>('.mk-sec')
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in')
            io.unobserve(en.target)
          }
        }),
      { root: scroller, threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={rootRef} className="mk" role="dialog" aria-modal="true" aria-labelledby="mk-title">
      <div ref={scrollRef} className="mk-scroll" data-lenis-prevent>
        <nav className="mk-bar" aria-label={K.docTitle}>
          <button ref={backRef} type="button" className="pg-btn" onClick={closePlate}>
            <span aria-hidden="true">←</span> {K.back}
          </button>
          <span className="mk-bar__t">{K.bar}</span>
          <span className="mk-lang" role="group" aria-label={K.langAria}>
            {(['pt', 'en'] as const).map((l) => (
              <button key={l} type="button" className={`pg-btn is-icon${l === lang ? ' is-on' : ''}`} aria-pressed={l === lang} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </span>
        </nav>

        <header className="mk-head">
          <div className="mk-id">
            <figure className="mk-photo mk-reveal">
              <img src={KIT_PHOTO} alt={K.photoAlt} decoding="async" />
            </figure>
            <div className="mk-id__text">
              <p className="mk-kicker mk-reveal">{K.kicker}</p>
              <h1 id="mk-title" className="mk-name mk-reveal">
                {K.name}
              </h1>
              <p className="mk-role mk-reveal">{K.role}</p>
              <p className="mk-place mk-reveal">
                <span aria-hidden="true">●</span> {K.place}
              </p>
            </div>
          </div>

          <div className="mk-total mk-reveal">
            <p className="mk-label">{K.totalLabel}</p>
            <p className="mk-total__v">
              {K.total}
              <sup>*</sup>
            </p>
            <p className="mk-platforms">
              {K.platforms.map((p) => (
                <a key={p.name} href={p.href} target="_blank" rel="noreferrer">
                  <span>{p.name}</span> <b>{p.v}{p.mark}</b> <span aria-hidden="true">↗</span>
                </a>
              ))}
            </p>
          </div>

          <aside className="mk-collab mk-reveal">
            <p className="mk-collab__t">{K.collabT}</p>
            <p className="mk-collab__b">{K.collabB}</p>
            <CopyEmail className="fim__btn is-solid" />
          </aside>
        </header>

        <section className="mk-sec">
          <h2 className="mk-sec__t">{K.aboutT}</h2>
          <div className="mk-about">
            <div>
              {K.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mk-highlight">
              <span className="mk-highlight__v">{K.highlight.v}</span>
              <span className="mk-highlight__t">{K.highlight.t}</span>
            </p>
          </div>
        </section>

        <div className="mk-ig">
          <p className="mk-ig__t">{K.igT} · @goncalopmfilipe</p>
          <p className="mk-label">{K.igSync}</p>
        </div>

        {K.blocks.map((b) => (
          <section key={b.t} className="mk-sec">
            <h2 className="mk-sec__t">
              {b.t}
              {b.note && <span>{b.note}</span>}
            </h2>
            <Stats stats={b.stats} />
          </section>
        ))}

        <section className="mk-sec">
          <h2 className="mk-sec__t">
            {K.audT}
            <span>{K.audNote}</span>
          </h2>
          <div className="mk-aud">
            <Stack data={K.gender} />
            <Bars data={K.country} />
            <Bars data={K.ages} note={K.agesNote} />
            <Bars data={K.cities} />
          </div>
        </section>

        <section className="mk-sec">
          <h2 className="mk-sec__t">{K.formatsT}</h2>
          <ul className="mk-list">
            {K.formats.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <section className="mk-sec">
          <h2 className="mk-sec__t">{K.workT}</h2>
          <div className="mk-work">
            {K.work.map((w) => (
              <figure key={w.src}>
                <img src={w.src} alt={w.alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </section>

        <section className="mk-sec mk-notes">
          <h2 className="mk-sec__t">{K.notesT}</h2>
          <ul>
            {K.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>

        <footer className="mk-end">
          <p className="mk-end__t">
            {K.endT1}
            <br />
            <em>{K.endT2}</em>
          </p>
          <p className="mk-end__links">
            <CopyEmail className="fim__btn is-solid" />
            <a href={KIT_LINKS.instagram} className="fim__btn" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a href={KIT_LINKS.tiktok} className="fim__btn" target="_blank" rel="noreferrer">
              TikTok ↗
            </a>
            <a href={PERSON.linkedin} className="fim__btn" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </p>
        </footer>
      </div>
    </div>
  )
}

function Stats({ stats }: { stats: KitStat[] }) {
  return (
    <div className="mk-stats">
      {stats.map((s, i) => (
        <div key={s.l} className="mk-stat" style={{ ['--i' as string]: i }}>
          <span className="mk-stat__l">{s.l}</span>
          <span className="mk-stat__v">{s.v}</span>
          <span className="mk-stat__s">{s.s ?? '\u00a0'}</span>
        </div>
      ))}
    </div>
  )
}

const pct = (n: number, lang: string) => `${n.toLocaleString(lang === 'pt' ? 'pt-PT' : 'en-GB', { minimumFractionDigits: 1 })}%`

// Barras horizontais: o comprimento é relativo à maior linha; o valor escrito é o real.
function Bars({ data, note }: { data: KitRows; note?: string }) {
  const lang = useLang()
  const max = Math.max(...data.rows.map((r) => r[1]))
  return (
    <figure className="mk-chart">
      <figcaption className="mk-label">{data.t}</figcaption>
      <ul className="mk-bars">
        {data.rows.map(([k, v], i) => (
          <li key={k} style={{ ['--w' as string]: `${(v / max) * 100}%`, ['--i' as string]: i }}>
            <span className="mk-bars__k">{k}</span>
            <span className="mk-bars__v">{pct(v, lang)}</span>
            <span className="mk-bars__b" aria-hidden="true">
              <i />
            </span>
          </li>
        ))}
      </ul>
      {note && <p className="mk-chart__note">{note}</p>}
    </figure>
  )
}

// Uma só barra dividida (género): soma perto de 100%.
function Stack({ data }: { data: KitRows }) {
  const lang = useLang()
  return (
    <figure className="mk-chart">
      <figcaption className="mk-label">{data.t}</figcaption>
      <div className="mk-stack" aria-hidden="true">
        {data.rows.map(([k, v], i) => (
          <i key={k} className={`is-${i}`} style={{ flexGrow: v }} />
        ))}
      </div>
      <ul className="mk-legend">
        {data.rows.map(([k, v], i) => (
          <li key={k}>
            <i className={`is-${i}`} aria-hidden="true" />
            <span className="mk-legend__v">{pct(v, lang)}</span>
            <span>{k}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
