export const CATEGORIES = [
  {
    slug: "content-marketing",
    label: "Marketing de Conteúdo",
    description: "Prompts para podcasters, criadores e equipes de conteúdo que precisam reaproveitar transcrições em posts, newsletters e clips.",
    icon: "📣",
    count: 4,
  },
  {
    slug: "executive-business",
    label: "Executivo & Negócios",
    description: "Atas, resumos de reunião, análise de chamadas de vendas, inteligência competitiva e documentação para líderes e equipes corporativas.",
    icon: "💼",
    count: 6,
  },
  {
    slug: "general-content",
    label: "Conteúdo Geral",
    description: "Análise temática, síntese de múltiplas fontes, extração de dados estruturados e pesquisa qualitativa.",
    icon: "📄",
    count: 3,
  },
  {
    slug: "legal-professional",
    label: "Profissional Jurídico",
    description: "Extração de fatos, cronologias, resumos processuais e análise de depoimentos para advogados e paralegal.",
    icon: "⚖️",
    count: 2,
  },
  {
    slug: "multilingual",
    label: "Multilíngue",
    description: "Resumos, traduções e adaptações de transcrições para equipes e stakeholders em múltiplos idiomas.",
    icon: "🌐",
    count: 1,
  },
]

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
)
