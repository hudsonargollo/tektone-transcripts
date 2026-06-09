export const CATEGORIES = [
  {
    slug: "content-marketing",
    label: "Marketing de Conteúdo",
    description: "Prompts para podcasters, criadores e equipes de conteúdo que precisam reaproveitar transcrições em posts, newsletters e clips.",
    icon: "📣",
    count: 28,
  },
  {
    slug: "executive-business",
    label: "Executivo & Negócios",
    description: "Atas, resumos de reunião, análise de chamadas de vendas e documentação para líderes e equipes corporativas.",
    icon: "💼",
    count: 32,
  },
  {
    slug: "general-content",
    label: "Conteúdo Geral",
    description: "Prompts versáteis para transcrições de entrevistas, notas de pesquisa e documentação de projetos.",
    icon: "📄",
    count: 24,
  },
  {
    slug: "legal-professional",
    label: "Profissional Jurídico",
    description: "Extração de fatos, cronologias, resumos processuais e análise de depoimentos para advogados e paralegal.",
    icon: "⚖️",
    count: 22,
  },
  {
    slug: "multilingual",
    label: "Multilíngue",
    description: "Resumos, traduções e adaptações de transcrições para equipes e stakeholders em múltiplos idiomas.",
    icon: "🌐",
    count: 16,
  },
]

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
)
