import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { setLang, useLang } from './i18n'
import Icon from './Icon'
import { projetosFor, projetosUi, type Projeto } from './projetos-dados'
import CopyEmail from './CopyEmail'
import { prefersReducedMotion } from './lib/motion'
import { closePlate, MEDIA_KIT_HASH } from './lib/route'

// Página «Ver projetos» (#/projetos): por cima do Início, como o media kit, com scroll próprio.
export default function Projetos() {
  const lang = useLang()
  const U = projetosUi(lang)
  const P = projetosFor(lang)
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(root, { opacity: 0, duration: 0.45, ease: 'power2.out' })
      gsap.from('.pj-head > *', { y: 24, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.1 })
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

  // Os vídeos só tocam quando estão no ecrã (poupa bateria e dados); as secções entram ao aparecer.
  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return
    const reduced = prefersReducedMotion()
    const secs = scroller.querySelectorAll<HTMLElement>('.mk-sec')
    const vids = scroller.querySelectorAll<HTMLVideoElement>('video')
    if (!('IntersectionObserver' in window)) {
      secs.forEach((s) => s.classList.add('is-in'))
      return
    }
    const seen = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            seen.unobserve(e.target)
          }
        }),
      { root: scroller, threshold: 0.08 },
    )
    secs.forEach((s) => (reduced ? s.classList.add('is-in') : seen.observe(s)))
    const play = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const v = e.target as HTMLVideoElement
          if (e.isIntersecting) {
            if (v.preload === 'none') v.preload = 'auto'
            v.play().catch(() => {})
          } else v.pause()
        }),
      { root: scroller, threshold: 0.25 },
    )
    if (!reduced) vids.forEach((v) => play.observe(v))
    return () => {
      seen.disconnect()
      play.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} className="mk pj" role="dialog" aria-modal="true" aria-labelledby="pj-title">
      <div ref={scrollRef} className="mk-scroll" data-lenis-prevent>
        <nav className="mk-bar" aria-label={U.docTitle}>
          <button ref={backRef} type="button" className="pg-btn" onClick={closePlate}>
            <Icon name="left" /> {U.back}
          </button>
          <span className="mk-bar__t">{U.bar}</span>
          <span className="mk-lang" role="group" aria-label={U.langAria}>
            {(['pt', 'en'] as const).map((l) => (
              <button key={l} type="button" className={`pg-btn is-icon${l === lang ? ' is-on' : ''}`} aria-pressed={l === lang} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </span>
        </nav>

        <header className="pj-head">
          <p className="mk-kicker">{U.kicker}</p>
          <h1 id="pj-title" className="pj-title">
            {U.title1}
            <br />
            <span className="hl">{U.title2}</span>
          </h1>
          <p className="pj-lead">{U.lead}</p>
          <ol className="pj-index">
            {P.map((p, i) => (
              <li key={p.slug}>
                <a href={`#pj-${p.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(`pj-${p.slug}`)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' }) }}>
                  <span>{String(i + 1).padStart(2, '0')}</span> {p.name}
                </a>
              </li>
            ))}
          </ol>
        </header>

        {P.map((p, i) => (
          <Bloco key={p.slug} p={p} i={i} U={U} />
        ))}

        <footer className="mk-end">
          <p className="mk-end__t">
            {U.endT1}
            <br />
            <span className="hl">{U.endT2}</span>
          </p>
          <p className="pj-end__b">{U.endBody}</p>
          <p className="mk-end__links">
            <CopyEmail className="fim__btn is-solid" />
            <a href={MEDIA_KIT_HASH} className="fim__btn">
              {U.kit} <Icon name="out" size={12} />
            </a>
          </p>
        </footer>
      </div>
    </div>
  )
}

type UI = ReturnType<typeof projetosUi>

function Bloco({ p, i, U }: { p: Projeto; i: number; U: UI }) {
  const reduced = prefersReducedMotion()
  const video = (src: string, poster: string, dev: string) => (
    <video src={src} poster={poster} muted loop playsInline autoPlay={!reduced} controls={reduced} preload={i === 0 ? 'auto' : 'none'} aria-label={U.videoAria(p.name, dev)} disablePictureInPicture />
  )
  return (
    <section id={`pj-${p.slug}`} className="mk-sec pj-sec" style={{ ['--pj-tint' as string]: p.tint }}>
      <h2 className="mk-sec__t">
        <span className="pj-no">{String(i + 1).padStart(2, '0')}</span>
        {p.name}
        <span>{p.kicker}</span>
      </h2>

      <div className="pj-media">
        <figure className="pj-browser">
          <div className="pj-browser__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{p.host}</span>
          </div>
          {video(p.desktop, p.desktopPoster, U.desktop)}
          <figcaption className="mk-label">{U.desktop}</figcaption>
        </figure>
        <figure className="pj-phone">
          <div className="pj-phone__frame">{video(p.mobile, p.mobilePoster, U.mobile)}</div>
          <figcaption className="mk-label">{U.mobile}</figcaption>
        </figure>
      </div>

      <div className="pj-text">
        <div>
          <p className="pj-desc">{p.desc}</p>
          {p.note && <p className="pj-note">{p.note}</p>}
          {p.href && p.link && (
            <p className="mk-platforms">
              <a href={p.href} target="_blank" rel="noreferrer">
                <span>{p.link}</span> <b>{p.host}</b> <Icon name="out" size={12} />
              </a>
            </p>
          )}
        </div>
        <div>
          <p className="mk-label">{U.features}</p>
          <ul className="pj-list">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="mk-label pj-tech__t">{U.tech}</p>
          <p className="pg-tags">
            {p.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
