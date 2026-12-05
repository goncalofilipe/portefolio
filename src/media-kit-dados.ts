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
  kicker: 'Media kit · @goncalopmfilipe',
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
  collabB: 'Campanhas, parcerias, explicadores ou comentário. Envia-me a ideia e respondo com uma proposta.',
  aboutT: 'Sobre mim',
  about: [
    'Explico leis, custo de vida, habitação, salários e questões culturais em Reels de 30 a 45 segundos. Falo para quem sente a vida a apertar e quer perceber quem decide e quem ganha com isso.',
    'Leio a medida ao pormenor antes de gravar e nenhum número vai para o ar sem fonte. O guião, a gravação e a edição são meus. Também faço comentário em painéis de televisão.',
  ],
  highlight: { v: '89%', t: 'das contas que os meus Reels alcançaram nos últimos 30 dias ainda não me seguiam.' },
  igT: 'Instagram',
  igSync: 'Dados da API do Instagram a 4 de dezembro de 2026',
  blocks: [
    {
      t: 'Últimos 30 dias',
      stats: [
        { v: '852 mil', l: 'visualizações' },
        { v: '153 mil', l: 'contas alcançadas', s: '89% não me seguiam' },
        { v: '27,9 mil', l: 'contas que interagiram' },
        { v: '75,9 mil', l: 'interações' },
        { v: '+1054', l: 'novos seguidores', s: '418 deixaram de seguir' },
      ],
    },
    {
      t: 'Últimos 90 dias',
      stats: [
        { v: '4,7 M', l: 'visualizações' },
        { v: '921 mil', l: 'contas alcançadas' },
        { v: '40', l: 'Reels publicados' },
        { v: '39,7 mil', l: 'visualizações por Reel', s: 'mediana; a média é 80,7 mil' },
        { v: '25,8 mil', l: 'contas alcançadas por Reel', s: 'mediana' },
      ],
    },
    {
      t: 'Reels desde fevereiro de 2024',
      stats: [
        { v: '163', l: 'Reels publicados' },
        { v: '8,4 M', l: 'visualizações no total' },
        { v: '25', l: 'Reels acima das 100 mil visualizações' },
        { v: '38 mil', l: 'visualizações por Reel', s: 'mediana dos últimos 12 meses' },
      ],
    },
    {
      t: 'Qualidade da atenção',
      note: 'Por Reel, mediana dos últimos 12 meses',
      stats: [
        { v: '13,7%', l: 'taxa de interação sobre o alcance', s: '15,2% nos últimos 90 dias' },
        { v: '238', l: 'partilhas por Reel' },
        { v: '131', l: 'guardados por Reel' },
        { v: '20 s', l: 'tempo médio de visualização' },
        { v: '60%', l: 'continuam a ver depois dos 3 primeiros segundos', s: 'valor aproximado' },
      ],
    },
  ] as { t: string; note?: string; stats: KitStat[] }[],
  audT: 'Público',
  audNote: 'Seguidores do Instagram',
  country: { t: 'País', rows: [['Portugal', 87.6], ['Outros países', 12.4]] } as KitRows,
  cities: { t: 'Cidades', rows: [['Lisboa', 29.6], ['Porto', 9.1], ['Sintra', 5.2], ['Cascais', 3.6], ['Oeiras', 3.5]] } as KitRows,
  gender: { t: 'Género', rows: [['Mulheres', 47.9], ['Homens', 35.7], ['Não indicado', 16.3]] } as KitRows,
  ages: { t: 'Idades', rows: [['18–24', 5.8], ['25–34', 29.9], ['35–44', 29.1], ['45–54', 21.5], ['Outras', 13.7]] } as KitRows,
  agesNote: 'Quem interage é mais jovem: 10,6% têm entre 18 e 24 anos.',
  formatsT: 'Formatos',
  formats: [
    'Reel em colaboração, com guião, gravação e edição feitos por mim.',
    'Explicador sobre uma lei, uma medida ou uma campanha.',
    'Comentário e participação em painéis, podcasts e debates.',
    'Guião e edição de vídeo para outras contas.',
  ],
  workT: 'Em vídeo',
  work: [
    { src: imgTv, alt: 'Gonçalo num painel de comentário em televisão, com o nome no oráculo' },
    { src: imgReel4, alt: 'Gonçalo num Reel gravado em casa, com plantas ao fundo' },
    { src: imgReel2, alt: 'Fotograma de um Reel com a legenda «o que está»' },
    { src: imgReel3, alt: 'Fotograma de um Reel com um círculo vermelho animado' },
  ],
  notesT: 'Notas sobre os números',
  notes: [
    'Dados do Instagram tirados da API a 4 de dezembro de 2026.',
    'A taxa de interação é calculada sobre o alcance de cada Reel, não sobre o número de seguidores.',
    'Os últimos 90 dias incluem um pico em outubro. No último mês, a mediana por Reel foi de 28,6 mil visualizações (8 Reels). A mediana de 12 meses, 38 mil, é a referência mais estável.',
    '* O número do TikTok é aproximado e não foi verificado por API.',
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
  kicker: 'Media kit · @goncalopmfilipe',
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
  collabB: 'Campaigns, partnerships, explainers or commentary. Send me the idea and I’ll reply with a proposal.',
  aboutT: 'About me',
  about: [
    'I explain laws, the cost of living, housing, wages and cultural issues in 30 to 45 second Reels, in Portuguese. I speak to people who feel life getting tighter and want to understand who decides and who gains from it.',
    'I read the measure in detail before recording and no number goes on air without a source. The script, the recording and the editing are mine. I also comment on television panels.',
  ],
  highlight: { v: '89%', t: 'of the accounts my Reels reached in the last 30 days did not follow me yet.' },
  igT: 'Instagram',
  igSync: 'Instagram API data as of 4 December 2026',
  blocks: [
    {
      t: 'Last 30 days',
      stats: [
        { v: '852K', l: 'views' },
        { v: '153K', l: 'accounts reached', s: '89% were not following' },
        { v: '27.9K', l: 'accounts engaged' },
        { v: '75.9K', l: 'interactions' },
        { v: '+1,054', l: 'new followers', s: '418 unfollowed' },
      ],
    },
    {
      t: 'Last 90 days',
      stats: [
        { v: '4.7M', l: 'views' },
        { v: '921K', l: 'accounts reached' },
        { v: '40', l: 'Reels published' },
        { v: '39.7K', l: 'views per Reel', s: 'median; the average is 80.7K' },
        { v: '25.8K', l: 'accounts reached per Reel', s: 'median' },
      ],
    },
    {
      t: 'Reels since February 2024',
      stats: [
        { v: '163', l: 'Reels published' },
        { v: '8.4M', l: 'total views' },
        { v: '25', l: 'Reels above 100K views' },
        { v: '38K', l: 'views per Reel', s: 'median of the last 12 months' },
      ],
    },
    {
      t: 'Quality of attention',
      note: 'Per Reel, median of the last 12 months',
      stats: [
        { v: '13.7%', l: 'engagement rate on reach', s: '15.2% in the last 90 days' },
        { v: '238', l: 'shares per Reel' },
        { v: '131', l: 'saves per Reel' },
        { v: '20 s', l: 'average watch time' },
        { v: '60%', l: 'keep watching after the first 3 seconds', s: 'approximate' },
      ],
    },
  ],
  audT: 'Audience',
  audNote: 'Instagram followers',
  country: { t: 'Country', rows: [['Portugal', 87.6], ['Other countries', 12.4]] },
  cities: { t: 'Cities', rows: [['Lisbon', 29.6], ['Porto', 9.1], ['Sintra', 5.2], ['Cascais', 3.6], ['Oeiras', 3.5]] },
  gender: { t: 'Gender', rows: [['Women', 47.9], ['Men', 35.7], ['Not stated', 16.3]] },
  ages: { t: 'Age', rows: [['18–24', 5.8], ['25–34', 29.9], ['35–44', 29.1], ['45–54', 21.5], ['Other', 13.7]] },
  agesNote: 'People who interact are younger: 10.6% are between 18 and 24.',
  formatsT: 'Formats',
  formats: [
    'Collaboration Reel, with script, recording and editing done by me.',
    'Explainer on a law, a policy or a campaign.',
    'Commentary and participation in panels, podcasts and debates.',
    'Scripting and video editing for other accounts.',
  ],
  workT: 'On video',
  work: [
    { src: imgTv, alt: 'Gonçalo on a television commentary panel, with his name on the caption' },
    { src: imgReel4, alt: 'Gonçalo in a Reel recorded at home, with plants in the background' },
    { src: imgReel2, alt: 'Frame from a Reel with the caption “o que está”' },
    { src: imgReel3, alt: 'Frame from a Reel with an animated red circle' },
  ],
  notesT: 'Notes on the figures',
  notes: [
    'Instagram data taken from the API on 4 December 2026.',
    'The engagement rate is calculated on each Reel’s reach, not on the number of followers.',
    'The last 90 days include a peak in October. In the last month, the median per Reel was 28.6K views (8 Reels). The 12-month median, 38K, is the most stable reference.',
    '* The TikTok figure is approximate and was not verified through an API.',
  ],
  endT1: 'Got an idea?',
  endT2: 'Talk to me.',
}

const KITS: Record<Lang, Kit> = { pt, en }
export const kitFor = (l: Lang) => KITS[l]
