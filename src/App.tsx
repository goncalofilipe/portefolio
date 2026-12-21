import { useCallback, useEffect, useRef, useState } from 'react'
import Hero from './Hero'
import Mosaico from './Mosaico'
import Fim from './Fim'
import PlatePage from './PlatePage'
import MediaKit from './MediaKit'
import Projetos from './Projetos'
import CiberGoncalo from './ciber/CiberGoncalo'
import Prefs from './Prefs'
import * as cg from './ciber/script'
import { indexOf, PLATES } from './content'
import { onLangChange, useLang, usePlates, useT } from './i18n'
import { kitFor } from './media-kit-dados'
import { projetosUi } from './projetos-dados'
import { hero } from './lib/hero'
import { openPlate, useRoute } from './lib/route'

export default function App() {
  const route = useRoute()
  const pageIndex = route.name === 'placa' ? indexOf(route.slug) : -1
  const onPage = pageIndex >= 0
  // folhas por cima do Início que não são placas: o media kit e os projetos
  const sheet = route.name === 'mediakit' || route.name === 'projetos' ? route.name : null
  const covered = onPage || !!sheet // há uma página por cima do Início
  const fromRect = useRef<DOMRect | null>(null)
  const lastPage = useRef(-1)
  const ready = useRef(false)
  const introTimer = useRef<number | undefined>(undefined)
  const touched = useRef(false)
  const onPageRef = useRef(onPage)
  onPageRef.current = covered
  const sheetRef = useRef(sheet)
  sheetRef.current = sheet
  const sheetWasOpen = useRef<string | null>(null)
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
    const name = onPage ? L[pageIndex].title : sheet === 'mediakit' ? kitFor(lang).docTitle : sheet === 'projetos' ? projetosUi(lang).docTitle : T.docHome
    document.title = `${name} · Gonçalo Filipe`
  }, [onPage, sheet, pageIndex, L, T, lang])

  // Mudança de língua (só acontece no Início): o avatar confirma na nova língua.
  useEffect(
    () =>
      onLangChange(() => {
        if (sheetRef.current === 'mediakit') cg.mediaKit()
        else if (sheetRef.current === 'projetos') cg.projetos()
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
    } else if (sheet) {
      touched.current = true
      hero.lock()
      if (sheet === 'mediakit') cg.mediaKit()
      else cg.projetos()
      sheetWasOpen.current = sheetWasOpen.current ?? sheet
    } else {
      hero.unlock()
      if (sheetWasOpen.current) {
        // volta ao botão que abriu a primeira folha
        document.querySelector<HTMLElement>(`[data-abre="${sheetWasOpen.current}"]`)?.focus({ preventScroll: true })
        sheetWasOpen.current = null
        cg.greet()
      } else if (lastPage.current >= 0) {
        hero.focusCard(lastPage.current)
        cg.plateIntro(lastPage.current)
      }
      fromRect.current = null
    }
  }, [onPage, sheet, pageIndex])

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
      {sheet === 'mediakit' && <MediaKit />}
      {sheet === 'projetos' && <Projetos />}
      <Prefs visible={!covered && inHero} />
      <CiberGoncalo placement={onPage ? 'page' : 'home'} />
    </>
  )
}
