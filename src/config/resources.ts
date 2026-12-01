import type { IconType } from '@/components/icons/brand-icons'
import {
  Activity,
  Briefcase,
  Building2,
  Coffee,
  Film,
  Gamepad2,
  Globe,
  LayoutGrid,
  Phone,
  ShoppingCart,
  Sparkles,
  Vote,
  Wand2,
} from 'lucide-react'

/**
 * Catálogo único de recursos do hub.
 *
 * Para adicionar um recurso novo basta incluir uma entrada em `items`.
 * - `kind: 'internal'` → página construída dentro deste app (`to` = rota).
 *   Enquanto a página não existir use `status: 'soon'`.
 * - `kind: 'external'` → projeto/ferramenta hospedado fora deste app (`href`).
 *
 * TODO: troque as URLs marcadas abaixo pelos links reais dos projetos externos.
 */

export type ResourceStatus = 'available' | 'soon'

type ResourceBase = {
  id: string
  title: string
  description: string
  icon: IconType
  /** Termos extras considerados na busca */
  keywords?: string[]
}

export type InternalResource = ResourceBase & {
  kind: 'internal'
  /** Rota do app que abre o recurso (ex.: '/painel') */
  to: string
  status?: ResourceStatus
}

export type ExternalResource = ResourceBase & {
  kind: 'external'
  href: string
}

export type Resource = InternalResource | ExternalResource

export type ResourceCategory = {
  id: string
  title: string
  description: string
  /** Ícone exibido no cabeçalho da seção */
  icon: IconType
  /** Cor de destaque aplicada ao ícone da seção e dos cards */
  accent: string
  items: Resource[]
}

export const resourceCategories: ResourceCategory[] = [
  {
    id: 'workspace',
    title: 'Workspace',
    description: 'Ferramentas construídas dentro do Otherside',
    icon: LayoutGrid,
    accent: 'oklch(0.62 0.2 292)',
    items: [
      {
        id: 'ibusquei',
        title: 'iBusquei',
        description: 'Listas de compras por setor, com rodadas reutilizáveis offline.',
        icon: ShoppingCart,
        kind: 'internal',
        to: '/ibusquei',
        keywords: ['compras', 'lista', 'mercado', 'setores', 'rodada', 'offline'],
      },
    ],
  },
  {
    id: 'externos',
    title: 'Projetos externos',
    description: 'Ferramentas e perfis hospedados fora do Otherside',
    icon: Globe,
    accent: 'oklch(0.66 0.15 245)',
    items: [
      {
        id: 'tracker',
        title: 'Tracker',
        description: 'Painel de acompanhamento do projeto.',
        icon: Activity,
        kind: 'external',
        href: 'https://tracker-ecru-six.vercel.app/',
        keywords: ['tracker', 'acompanhamento', 'monitoramento'],
      },
      {
        id: 'orelhao',
        title: 'Orelhão',
        description: 'Projeto hospedado externamente.',
        icon: Phone,
        kind: 'external',
        href: 'https://orelhao-seven.vercel.app/',
        keywords: ['orelhão', 'projeto'],
      },
      {
        id: 'tiktak',
        title: 'TikTak',
        description: 'Projeto hospedado externamente.',
        icon: Gamepad2,
        kind: 'external',
        href: 'https://tiktak-mocha.vercel.app/',
        keywords: ['tiktak', 'jogo', 'projeto'],
      },
      {
        id: 'spellquest',
        title: 'SpellQuest',
        description: 'Projeto hospedado externamente.',
        icon: Wand2,
        kind: 'external',
        href: 'https://spellquest-bay.vercel.app/',
        keywords: ['spellquest', 'jogo', 'projeto'],
      },
      {
        id: 'cha-da-jade',
        title: 'Chá da Jade',
        description: 'Projeto hospedado externamente.',
        icon: Coffee,
        kind: 'external',
        href: 'https://replies-indol.vercel.app/',
        keywords: ['chá da jade', 'cha', 'jade', 'projeto'],
      },
      {
        id: 'my-portfolio',
        title: 'My Portfolio',
        description: 'Portfólio pessoal.',
        icon: Briefcase,
        kind: 'external',
        href: 'https://msjc.vercel.app/',
        keywords: ['portfolio', 'portfólio', 'projeto'],
      },
    ],
  },
  {
    id: 'ipim',
    title: 'IPIM',
    description: 'Projetos e ferramentas do IPIM',
    icon: Building2,
    accent: 'oklch(0.64 0.19 25)',
    items: [
      {
        id: 'ipim-site',
        title: 'IPIM',
        description: 'Site institucional do IPIM.',
        icon: Building2,
        kind: 'external',
        href: 'https://ipimacaubal.com.br',
        keywords: ['ipim', 'acarubal', 'site'],
      },
      {
        id: 'lumina',
        title: 'Lumina',
        description: 'Gerenciamento financeiro.',
        icon: Sparkles,
        kind: 'external',
        href: 'https://lumina-omega-one.vercel.app/',
        keywords: ['lumina', 'financeiro', 'gestão', 'projeto'],
      },
      {
        id: 'voting',
        title: 'Voting',
        description: 'Sistema de votação.',
        icon: Vote,
        kind: 'external',
        href: 'https://voting-dusky.vercel.app/login',
        keywords: ['voting', 'votação', 'projeto'],
      },
      {
        id: 'jericofilms',
        title: 'JericoFilms',
        description: 'Catálogo de filmes.',
        icon: Film,
        kind: 'external',
        href: 'https://stripim-nine.vercel.app/',
        keywords: ['jericofilms', 'films', 'filmes', 'projeto'],
      },
    ],
  },
]

export const allResources: Resource[] = resourceCategories.flatMap(
  (category) => category.items,
)

/** Recursos internos que ainda não têm página construída. */
export function isComingSoon(resource: Resource): boolean {
  return resource.kind === 'internal' && resource.status === 'soon'
}

/** Recursos que podem ser abertos agora (usado pelo Command Palette). */
export const availableResources: Resource[] = allResources.filter(
  (resource) => !isComingSoon(resource),
)

function matches(resource: Resource, term: string) {
  const haystack = [
    resource.title,
    resource.description,
    ...(resource.keywords ?? []),
  ]
    .join(' ')
    .toLowerCase()

  return haystack.includes(term)
}

/**
 * Filtra o catálogo por título, descrição e palavras-chave.
 * Categorias sem resultados são omitidas do retorno.
 */
export function searchResources(
  query: string,
  categories: ResourceCategory[] = resourceCategories,
): ResourceCategory[] {
  const term = query.trim().toLowerCase()
  if (!term) return categories

  return categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => matches(item, term)),
    }))
    .filter((category) => category.items.length > 0)
}
