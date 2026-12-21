// «Ver projetos»: três projetos com clips de 20 s (computador e telemóvel), gravados com
// ~/DEV/demos/portefolio/clips.mjs. Para regravar: ver o README desse projeto.
import type { Lang } from './i18n'
import rafD from '../assets/projetos/rafeira-desktop.mp4'
import rafDp from '../assets/projetos/rafeira-desktop.jpg'
import rafM from '../assets/projetos/rafeira-mobile.mp4'
import rafMp from '../assets/projetos/rafeira-mobile.jpg'
import diaD from '../assets/projetos/diaspora-desktop.mp4'
import diaDp from '../assets/projetos/diaspora-desktop.jpg'
import diaM from '../assets/projetos/diaspora-mobile.mp4'
import diaMp from '../assets/projetos/diaspora-mobile.jpg'
import acaD from '../assets/projetos/acassio-desktop.mp4'
import acaDp from '../assets/projetos/acassio-desktop.jpg'
import acaM from '../assets/projetos/acassio-mobile.mp4'
import acaMp from '../assets/projetos/acassio-mobile.jpg'

type Media = { desktop: string; desktopPoster: string; mobile: string; mobilePoster: string; host: string }
type Text = { kicker: string; desc: string; features: string[]; note?: string; link?: string }
export type Projeto = { slug: string; name: string; tech: string[]; href?: string; tint: string } & Media & Text

const BASE: Record<string, Omit<Projeto, keyof Text>> = {
  rafeira: {
    slug: 'rafeira', name: 'A Rafeira', href: 'https://arafeira.pt', host: 'arafeira.pt', tint: '#ff1f0f',
    tech: ['Astro', 'Node.js', 'sharp', 'Caddy', 'VPS própria'],
    desktop: rafD, desktopPoster: rafDp, mobile: rafM, mobilePoster: rafMp,
  },
  diaspora: {
    slug: 'diaspora', name: 'Diáspora', href: 'https://diasporalx.pt', host: 'diasporalx.pt', tint: '#f2c21b',
    tech: ['Next.js', 'Prisma', 'SQLite', 'Auth.js', 'nodemailer'],
    desktop: diaD, desktopPoster: diaDp, mobile: diaM, mobilePoster: diaMp,
  },
  acassio: {
    slug: 'acassio', name: 'Acassio', host: 'Acassio · app de computador', tint: '#22344a',
    tech: ['Python', 'Tauri', 'JavaScript', 'API do Instagram'],
    desktop: acaD, desktopPoster: acaDp, mobile: acaM, mobilePoster: acaMp,
  },
}

const TEXT: Record<Lang, Record<string, Text>> = {
  pt: {
    rafeira: {
      kicker: 'Site institucional · arafeira.pt',
      desc: 'Site da Rafeira, uma estrutura de criação artística fundada em 2025. Mostra as criações, as formações, os intercâmbios, a agenda e uma loja de livros. As páginas são estáticas e rápidas, e a equipa muda os conteúdos num backoffice feito à medida, sem depender de plataformas pagas.',
      features: [
        'Backoffice próprio para editar projetos, formações, livros, pessoas e páginas.',
        'Newsletter e formulários com consentimento e proteção contra spam.',
        'Imagens otimizadas em AVIF e WebP.',
        'Publicações do Instagram importadas e ligadas a cada projeto.',
        'Alojado num servidor próprio, só com software de código aberto.',
      ],
      link: 'Ver o site',
    },
    diaspora: {
      kicker: 'Site e gestão de sócios · diasporalx.pt',
      desc: 'Site da associação cultural a que presido, que junta pessoas imigrantes em Lisboa. Numa só página estão a agenda, os bilhetes, os projetos e os contactos. Por trás está a gestão da associação: sócios, quotas, voluntariado e emails.',
      features: [
        'Área de sócio: criar conta, registar a quota, inscrever-se como voluntário e escrever à associação.',
        'Backoffice com eventos, sócios, pagamentos por confirmar, mensagens e envio de emails.',
        'Número de sócio atribuído quando a direção confirma o primeiro pagamento.',
        'HTTPS e cópias de segurança diárias no mesmo servidor próprio.',
      ],
      link: 'Ver o site',
    },
    acassio: {
      kicker: 'App de computador · comentários do Instagram',
      desc: 'Programa para Mac e Windows que ajuda quem cria conteúdo a gerir os comentários do Instagram. Junta as conversas, avalia-as com regras ou com a IA que a pessoa escolher e põe ocultar, responder ou apagar numa fila que só corre quando ela decide. Também mostra as publicações e os números da conta. Os dados ficam no computador.',
      features: [
        'Liga a conta pela API oficial do Instagram, com a app Meta de cada pessoa.',
        'IA à escolha: Anthropic, OpenAI, Gemini, OpenRouter, um modelo local no Ollama ou só regras.',
        'Nada é ocultado, respondido ou apagado sem passar pela fila.',
        'Tokens e chaves guardados no cofre do sistema.',
      ],
      note: 'Vídeo com dados da minha conta. O texto dos comentários está desfocado.',
    },
  },
  en: {
    rafeira: {
      kicker: 'Organisation website · arafeira.pt',
      desc: 'Website for A Rafeira, an artistic creation company founded in 2025. It shows its productions, training, exchanges, agenda and a bookshop. Pages are static and fast, and the team edits the content in a custom back office, with no paid platform behind it.',
      features: [
        'Custom back office to edit projects, courses, books, people and pages.',
        'Newsletter and forms with consent and spam protection.',
        'Images optimised as AVIF and WebP.',
        'Instagram posts imported and linked to each project.',
        'Hosted on a private server, using only open-source software.',
      ],
      link: 'Visit the site',
    },
    diaspora: {
      kicker: 'Website and membership management · diasporalx.pt',
      desc: 'Website for the cultural association I chair, which brings together immigrants in Lisbon. One page holds the agenda, tickets, projects and contacts. Behind it sits the association’s management: members, fees, volunteering and emails.',
      features: [
        'Member area: create an account, register the fee, sign up to volunteer and write to the association.',
        'Back office with events, members, payments to confirm, messages and email sending.',
        'Member number assigned once the board confirms the first payment.',
        'HTTPS and daily backups on the same private server.',
      ],
      link: 'Visit the site',
    },
    acassio: {
      kicker: 'Desktop app · Instagram comments',
      desc: 'A Mac and Windows program that helps creators handle Instagram comments. It gathers the conversations, assesses them with rules or with the AI each person chooses, and puts hide, reply or delete into a queue that only runs when they decide. It also shows the posts and account figures. The data stays on the computer.',
      features: [
        'Connects through the official Instagram API, with each person’s own Meta app.',
        'AI of your choice: Anthropic, OpenAI, Gemini, OpenRouter, a local Ollama model, or rules only.',
        'Nothing is hidden, answered or deleted without going through the queue.',
        'Tokens and keys kept in the system keychain.',
      ],
      note: 'Video with data from my account. Comment text is blurred.',
    },
  },
}

const UI = {
  pt: {
    docTitle: 'Projetos',
    bar: 'Projetos · 3',
    back: 'Início',
    langAria: 'Língua',
    kicker: 'Ver projetos',
    title1: 'Feito por mim,',
    title2: 'em uso.',
    lead: 'Três projetos que programei, com um vídeo de 20 segundos em computador e em telemóvel.',
    desktop: 'Computador',
    mobile: 'Telemóvel',
    features: 'O que faz',
    tech: 'Tecnologia',
    videoAria: (name: string, dev: string) => `Demonstração de ${name} em ${dev.toLowerCase()}, 20 segundos, sem som`,
    endT1: 'Precisas de um site?',
    endT2: 'Faço-o numa semana.',
    endBody: 'Também integro ferramentas de gestão e planeamento de redes sociais e faço consultoria informática para associações, ONG e organizações políticas.',
    kit: 'Media kit',
  },
  en: {
    docTitle: 'Projects',
    bar: 'Projects · 3',
    back: 'Home',
    langAria: 'Language',
    kicker: 'See projects',
    title1: 'Built by me,',
    title2: 'in use.',
    lead: 'Three projects I programmed, each with a 20-second video on desktop and on mobile.',
    desktop: 'Desktop',
    mobile: 'Mobile',
    features: 'What it does',
    tech: 'Technology',
    videoAria: (name: string, dev: string) => `Demo of ${name} on ${dev.toLowerCase()}, 20 seconds, no sound`,
    endT1: 'Need a website?',
    endT2: 'I’ll build it in a week.',
    endBody: 'I also set up social media management and planning tools, and do IT consulting for associations, NGOs and political organisations.',
    kit: 'Media kit',
  },
}

const ORDER = ['rafeira', 'diaspora', 'acassio']
export const projetosFor = (l: Lang): Projeto[] => ORDER.map((k) => ({ ...BASE[k], ...TEXT[l][k] }))
export const projetosUi = (l: Lang) => UI[l]
