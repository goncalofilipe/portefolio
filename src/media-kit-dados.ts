// Media kit: números do Instagram tirados da API a 4 de dezembro de 2026 (o TikTok é o valor indicado
// pelo Gonçalo, sem verificação). Para atualizar, muda os números aqui nas duas línguas.
import imgRetrato from '../assets/comunicador-mic.webp'
import imgTv from '../assets/galeria-comunicador-tv.webp'
import imgReel4 from '../assets/galeria-reel-4.webp'
import imgReel2 from '../assets/galeria-reel-2.webp'
import imgReel3 from '../assets/galeria-reel-3.webp'
import type { Lang } from './i18n'

export type KitStat = { v: string; l: string; s?: string }
export type KitRows = { t: string; rows: [string, number][] }

const IG = 'https://www.instagram.com/goncalopmfilipe/'
const TT = 'https://www.tiktok.com/@goncalopmfilipe'

export const KIT_PHOTO = imgRetrato
export const KIT_LINKS = { instagram: IG, tiktok: TT }

const pt = {
  docTitle: 'Media kit',
  bar: 'Media kit · 4.12.2026',
  back: 'Início',
  langAria: 'Língua',
  name: 'Gonçalo Filipe',
  role: 'Comentário político e social em Reels curtos.',
  place: 'Lisboa, Portugal',
  photoAlt: 'Gonçalo de camisa azul, a falar para a câmara com um microfone na mão',
  totalLabel: 'Seguidores no total',
  total: '36,7 mil',
  platforms: [
    { name: 'Instagram', v: '24,7 mil', href: IG, mark: '' },
    { name: 'TikTok', v: '12 mil', href: TT, mark: '*' },
  ],
  collabT: 'Vamos trabalhar juntos',
  collabB: 'Envia-me a ideia e respondo com uma proposta.',
  aboutT: 'Sobre mim',
  about: [
    'Explico leis, custo de vida, habitação e salários em Reels de 30 a 45 segundos, sempre com fonte. O guião, a gravação e a edição são meus. Também comento em painéis de televisão.',
  ],
  highlight: { v: '89%', t: 'das contas alcançadas nos últimos 30 dias ainda não me seguiam.' },
  igT: 'Instagram',
  igSync: 'Dados da API, 4 de dezembro de 2026',
  blocks: [
    {
      t: 'Últimos 30 dias',
      stats: [
        { v: '852 mil', l: 'visualizações' },
        { v: '153 mil', l: 'contas alcançadas' },
        { v: '75,9 mil', l: 'interações' },
        { v: '+1054', l: 'novos seguidores' },
      ],
    },
    {
      t: 'Últimos 90 dias',
      stats: [
        { v: '4,7 M', l: 'visualizações' },
        { v: '921 mil', l: 'contas alcançadas' },
        { v: '40', l: 'Reels publicados' },
        { v: '39,7 mil', l: 'visualizações por Reel (mediana)' },
      ],
    },
    {
      t: 'Desde fevereiro de 2024',
      stats: [
        { v: '163', l: 'Reels publicados' },
        { v: '8,4 M', l: 'visualizações no total' },
        { v: '25', l: 'Reels acima das 100 mil' },
        { v: '38 mil', l: 'visualizações por Reel (mediana de 12 meses)' },
      ],
    },
    {
      t: 'Por Reel',
      note: 'Mediana de 12 meses',
      stats: [
        { v: '13,7%', l: 'taxa de interação sobre o alcance' },
        { v: '238', l: 'partilhas' },
        { v: '131', l: 'guardados' },
        { v: '20 s', l: 'tempo médio de visualização' },
      ],
    },
  ] as { t: string; note?: string; stats: KitStat[] }[],
  audT: 'Público',
  audNote: 'Seguidores do Instagram',
  country: { t: 'País', rows: [['Portugal', 87.6], ['Outros países', 12.4]] } as KitRows,
  cities: { t: 'Cidades', rows: [['Lisboa', 29.6], ['Porto', 9.1], ['Sintra', 5.2], ['Cascais', 3.6], ['Oeiras', 3.5]] } as KitRows,
  gender: { t: 'Género', rows: [['Mulheres', 47.9], ['Homens', 35.7], ['Não indicado', 16.3]] } as KitRows,
  ages: { t: 'Idades', rows: [['18–24', 5.8], ['25–34', 29.9], ['35–44', 29.1], ['45–54', 21.5], ['Outras', 13.7]] } as KitRows,
  agesNote: 'Quem interage é mais jovem: 10,6% têm 18 a 24 anos.',
  formatsT: 'Formatos',
  formats: ['Reel em colaboração', 'Explicador de uma lei ou campanha', 'Painéis, podcasts e debates', 'Guião e edição para outras contas'],
  workT: 'Em vídeo',
  work: [
    { src: imgTv, alt: 'Gonçalo num painel de comentário em televisão, com o nome no oráculo' },
    { src: imgReel4, alt: 'Gonçalo num Reel gravado em casa, com plantas ao fundo' },
    { src: imgReel2, alt: 'Fotograma de um Reel com a legenda «o que está»' },
    { src: imgReel3, alt: 'Fotograma de um Reel com um círculo vermelho animado' },
  ],
  notesT: 'Notas sobre os números',
  notes: [
    'A taxa de interação conta sobre o alcance de cada Reel, não sobre os seguidores.',
    'Os 90 dias incluem um pico em outubro; a mediana de 12 meses (38 mil) é a referência mais estável.',
    '* TikTok: valor aproximado, sem verificação por API.',
  ],
  endT1: 'Tens uma ideia?',
  endT2: 'Fala comigo.',
}

type Kit = typeof pt

const en: Kit = {
  docTitle: 'Media kit',
  bar: 'Media kit · 4.12.2026',
  back: 'Home',
  langAria: 'Language',
  name: 'Gonçalo Filipe',
  role: 'Political and social commentary in short Reels.',
  place: 'Lisbon, Portugal',
  photoAlt: 'Gonçalo in a blue shirt, talking to the camera with a microphone in hand',
  totalLabel: 'Total followers',
  total: '36.7K',
  platforms: [
    { name: 'Instagram', v: '24.7K', href: IG, mark: '' },
    { name: 'TikTok', v: '12K', href: TT, mark: '*' },
  ],
  collabT: 'Let’s work together',
  collabB: 'Send me the idea and I’ll reply with a proposal.',
  aboutT: 'About me',
  about: [
    'I explain laws, the cost of living, housing and wages in 30 to 45 second Reels, in Portuguese, always with a source. Script, recording and editing are mine. I also comment on television panels.',
  ],
  highlight: { v: '89%', t: 'of the accounts reached in the last 30 days did not follow me yet.' },
  igT: 'Instagram',
  igSync: 'API data, 4 December 2026',
  blocks: [
    {
      t: 'Last 30 days',
      stats: [
        { v: '852K', l: 'views' },
        { v: '153K', l: 'accounts reached' },
        { v: '75.9K', l: 'interactions' },
        { v: '+1,054', l: 'new followers' },
      ],
    },
    {
      t: 'Last 90 days',
      stats: [
        { v: '4.7M', l: 'views' },
        { v: '921K', l: 'accounts reached' },
        { v: '40', l: 'Reels published' },
        { v: '39.7K', l: 'views per Reel (median)' },
      ],
    },
    {
      t: 'Since February 2024',
      stats: [
        { v: '163', l: 'Reels published' },
        { v: '8.4M', l: 'total views' },
        { v: '25', l: 'Reels above 100K' },
        { v: '38K', l: 'views per Reel (12-month median)' },
      ],
    },
    {
      t: 'Per Reel',
      note: '12-month median',
      stats: [
        { v: '13.7%', l: 'engagement rate on reach' },
        { v: '238', l: 'shares' },
        { v: '131', l: 'saves' },
        { v: '20 s', l: 'average watch time' },
      ],
    },
  ],
  audT: 'Audience',
  audNote: 'Instagram followers',
  country: { t: 'Country', rows: [['Portugal', 87.6], ['Other countries', 12.4]] },
  cities: { t: 'Cities', rows: [['Lisbon', 29.6], ['Porto', 9.1], ['Sintra', 5.2], ['Cascais', 3.6], ['Oeiras', 3.5]] },
  gender: { t: 'Gender', rows: [['Women', 47.9], ['Men', 35.7], ['Not stated', 16.3]] },
  ages: { t: 'Age', rows: [['18–24', 5.8], ['25–34', 29.9], ['35–44', 29.1], ['45–54', 21.5], ['Other', 13.7]] },
  agesNote: 'People who interact are younger: 10.6% are 18 to 24.',
  formatsT: 'Formats',
  formats: ['Collaboration Reel', 'Explainer on a law or campaign', 'Panels, podcasts and debates', 'Scripting and editing for other accounts'],
  workT: 'On video',
  work: [
    { src: imgTv, alt: 'Gonçalo on a television commentary panel, with his name on the caption' },
    { src: imgReel4, alt: 'Gonçalo in a Reel recorded at home, with plants in the background' },
    { src: imgReel2, alt: 'Frame from a Reel with the caption “o que está”' },
    { src: imgReel3, alt: 'Frame from a Reel with an animated red circle' },
  ],
  notesT: 'Notes on the figures',
  notes: [
    'The engagement rate is on each Reel’s reach, not on followers.',
    'The 90 days include a peak in October; the 12-month median (38K) is the steadier reference.',
    '* TikTok: approximate, not verified through an API.',
  ],
  endT1: 'Got an idea?',
  endT2: 'Talk to me.',
}

const KITS: Record<Lang, Kit> = { pt, en }
export const kitFor = (l: Lang) => KITS[l]
