import { useCallback, useEffect, useRef, useState } from 'react'
import Hero from './Hero'
import Mosaico from './Mosaico'
import Fim from './Fim'
import PlatePage from './PlatePage'
import MediaKit from './MediaKit'
import CiberGoncalo from './ciber/CiberGoncalo'
import Prefs from './Prefs'
import * as cg from './ciber/script'
import { indexOf, PLATES } from './content'
import { onLangChange, useLang, usePlates, useT } from './i18n'
import { kitFor } from './media-kit-dados'
import { hero } from './lib/hero'
import { openPlate, useRoute } from './lib/route'

export default function App() {
  const route = useRoute()
  const pageIndex = route.name === 'placa' ? indexOf(route.slug) : -1
  const onPage = pageIndex >= 0
  const onKit = route.name === 'mediakit'
  const covered = onPage || onKit // há uma página por cima do Início
  const fromRect = useRef<DOMRect | null>(null)
  const lastPage = useRef(-1)
  const ready = useRef(false)
  const introTimer = useRef<number | undefined>(undefined)
  const touched = useRef(false)
  const onPageRef = useRef(onPage)
  onPageRef.current = covered
  const onKitRef = useRef(onKit)
  onKitRef.current = onKit
  const kitWasOpen = useRef(false)
  // dentro do carrossel (falso depois de a página passar para a grelha e o fecho)
  const [inHero, setInHero] = useState(true)
  const inHeroRef = useRef(true)
  const active = useRef(0)
  const L = usePlates()
  const T = useT()
  const lang = useLang()

  // Abrir: guarda a posição da placa para o recorte de entrada.
  const onOpen = useCallback((i: number) => {
    fromRect.current = hero.cardRect(i)
    openPlate(PLATES[i].slug)
  }, [])

  useEffect(() => {
    const name = onPage ? L[pageIndex].title : onKit ? kitFor(lang).docTitle : T.docHome
    document.title = `${name} · Gonçalo Filipe`
  }, [onPage, onKit, pageIndex, L, T, lang])

  // Mudança de língua (só acontece no Início): o avatar confirma na nova língua.
  useEffect(
    () =>
      onLangChange(() => {
        if (onKitRef.current) cg.mediaKit()
        else if (ready.current && !onPageRef.current) cg.languageChanged(active.current)
      }),
    [],
  )

  // Entrar e sair das páginas: trancar o scroll do herói, deixá-lo na placa certa, devolver o foco.
  useEffect(() => {
    if (onPage) {
      touched.current = true
      hero.jump(pageIndex)
      hero.lock()
      cg.pageContext(pageIndex)
      lastPage.current = pageIndex
    } else if (onKit) {
      touched.current = true
      hero.lock()
      cg.mediaKit()
      kitWasOpen.current = true
    } else {
      hero.unlock()
      if (kitWasOpen.current) {
        // volta ao botão que abriu o media kit
        kitWasOpen.current = false
        document.querySelector<HTMLElement>('.fl-intro__kit')?.focus({ preventScroll: true })
        cg.greet()
      } else if (lastPage.current >= 0) {
        hero.focusCard(lastPage.current)
        cg.plateIntro(lastPage.current)
      }
      fromRect.current = null
    }
  }, [onPage, onKit, pageIndex])

  const onActive = useCallback(
    (i: number) => {
      active.current = i
      if (!ready.current || covered) return
      touched.current = true
      window.clearTimeout(introTimer.current)
      // espera que o scroll assente antes de falar
      introTimer.current = window.setTimeout(() => {
        if (inHeroRef.current) cg.plateIntro(i)
      }, 450)
    },
    [covered],
  )

  const onInHero = useCallback((inside: boolean) => {
    inHeroRef.current = inside
    setInHero(inside)
  }, [])

  // a grelha e o fecho apresentam-se quando entram no ecrã
  const onGridSeen = useCallback(() => {
    if (!ready.current || onPageRef.current) return
    touched.current = true
    window.clearTimeout(introTimer.current)
    cg.gridIntro()
  }, [])
  const onEndSeen = useCallback(() => {
    if (!ready.current || onPageRef.current) return
    window.clearTimeout(introTimer.current)
    cg.finale()
  }, [])

  const onReady = useCallback(() => {
    ready.current = true
    if (!onPageRef.current) cg.greet()
    // dica única se ninguém mexer
    window.setTimeout(() => {
      if (!touched.current && !onPageRef.current) cg.hint()
    }, 22000)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <main className="fl-root" aria-hidden={covered || undefined} inert={covered || undefined}>
        <Hero paused={covered} onOpen={onOpen} onActive={onActive} onInHero={onInHero} onReady={onReady} />
        <Mosaico onOpen={onOpen} onSeen={onGridSeen} />
        <Fim onSeen={onEndSeen} />
      </main>
      {onPage && <PlatePage index={pageIndex} from={fromRect.current} />}
      {onKit && <MediaKit />}
      <Prefs visible={!covered && inHero} />
      <CiberGoncalo placement={onPage ? 'page' : 'home'} />
    </>
  )
}
