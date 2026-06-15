"use client"
import Head from "next/head"
import Link from "next/link"
import { useRouter } from "next/router"
import { useState, useMemo, useEffect } from "react"
import { getPrompts } from "../lib/prompts"
import { CATEGORIES } from "../lib/categories"
import PromptCard from "../components/PromptCard"
import SearchBar from "../components/SearchBar"

export async function getStaticProps() {
  const allPrompts = getPrompts()
  return { props: { allPrompts } }
}

export default function Biblioteca({ allPrompts }) {
  const router = useRouter()
  const q = router.isReady ? (router.query.q || "") : ""
  const categoria = router.isReady ? (router.query.categoria || "") : ""

  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    if (!router.isReady) return
    setSearch(q)
    setActiveCategory(categoria)
  }, [router.isReady, q, categoria])

  const filtered = useMemo(() => {
    const sq = search.toLowerCase().trim()
    return allPrompts.filter((p) => {
      const matchCat = !activeCategory || p.category === activeCategory
      const matchSearch =
        !sq ||
        p.title.toLowerCase().includes(sq) ||
        p.description.toLowerCase().includes(sq) ||
        p.tags.some((t) => t.toLowerCase().includes(sq)) ||
        p.useCases.some((uc) => uc.toLowerCase().includes(sq))
      return matchCat && matchSearch
    })
  }, [allPrompts, search, activeCategory])

  function selectCategory(slug) {
    const next = activeCategory === slug ? "" : slug
    setActiveCategory(next)
    router.replace(
      { pathname: "/biblioteca", query: { ...(search && { q: search }), ...(next && { categoria: next }) } },
      undefined,
      { shallow: true }
    )
  }

  function handleSearch(val) {
    setSearch(val)
    router.replace(
      { pathname: "/biblioteca", query: { ...(val && { q: val }), ...(activeCategory && { categoria: activeCategory }) } },
      undefined,
      { shallow: true }
    )
  }

  function clearFilters() {
    setSearch("")
    setActiveCategory("")
    router.push("/biblioteca")
  }

  const hasActiveFilters = search.trim() !== "" || activeCategory !== ""

  return (
    <>
      <Head>
        <title>Biblioteca de Prompts — TektoneTranscripts AI Prompts</title>
        <meta name="description" content="Biblioteca com 16+ prompts profissionais para transformar transcrições em resultados com IA." />
      </Head>

      <div className="page">
        {/* Header */}
        <div className="page-header">
          <div className="container">
            <div className="page-header__top">
              <div>
                <h1 className="page-title">Biblioteca de Prompts</h1>
                <p className="page-subtitle">Escolha entre {allPrompts.length} prompts otimizados</p>
              </div>
              <div className="page-stats">
                <span className="stat">
                  <strong>{filtered.length}</strong> resultado{filtered.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
            <div className="page-header__search">
              <SearchBar defaultValue={search} onSearch={handleSearch} />
            </div>
          </div>
        </div>

        <div className="container layout">
          {/* Sidebar */}
          <aside className={`sidebar ${showFilters ? "open" : ""}`}>
            <div className="sidebar__header">
              <h3 className="sidebar__title">Filtrar</h3>
              <button
                className="sidebar__close"
                onClick={() => setShowFilters(false)}
                aria-label="Fechar filtros"
              >
                ✕
              </button>
            </div>

            {/* Categories */}
            <div className="filter-group">
              <p className="filter-group__label">Categoria</p>
              <button
                className={`filter-pill ${!activeCategory ? "active" : ""}`}
                onClick={() => selectCategory("")}
              >
                Todas as categorias
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  className={`filter-pill ${activeCategory === cat.slug ? "active" : ""}`}
                  onClick={() => selectCategory(cat.slug)}
                >
                  <span className="filter-pill__icon">{cat.icon}</span>
                  <span className="filter-pill__label">{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <button className="btn-clear-filters" onClick={clearFilters}>
                ↺ Limpar filtros
              </button>
            )}
          </aside>

          {/* Toggle button for mobile */}
          <button
            className="sidebar-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            ⚙️ Filtros
          </button>

          {/* Grid */}
          <section className="grid-area">
            {filtered.length === 0 ? (
              <div className="empty">
                <div className="empty__icon">🔍</div>
                <p className="empty__title">Nenhum prompt encontrado</p>
                <p className="empty__sub">
                  {search.trim() && activeCategory
                    ? "Tente outras palavras ou categorias"
                    : search.trim()
                    ? "Tente outros termos de busca"
                    : "Tente outras categorias"}
                </p>
                {hasActiveFilters && (
                  <button className="btn btn--primary" onClick={clearFilters}>
                    ← Voltar para todos os prompts
                  </button>
                )}
              </div>
            ) : (
              <div className="prompt-grid">
                {filtered.map((p) => (
                  <PromptCard key={p.slug} prompt={p} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #fff;
        }

        .page-header {
          background: #fff;
          border-bottom: 1px solid #e8e6f0;
          padding: 32px 0;
        }

        .page-header__top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 28px;
          font-weight: 700;
          color: #1a1825;
          margin: 0;
        }

        .page-subtitle {
          font-size: 13px;
          color: #6b6880;
          margin: 6px 0 0 0;
        }

        .page-stats {
          text-align: right;
          white-space: nowrap;
        }

        .stat {
          font-size: 13px;
          color: #6b6880;
        }

        .stat strong {
          color: #534AB7;
          font-weight: 600;
        }

        .page-header__search {
          display: flex;
          justify-content: center;
        }

        .container {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .layout {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 32px;
          padding: 32px 0 56px;
          align-items: start;
          position: relative;
        }

        /* Sidebar */
        .sidebar {
          position: sticky;
          top: 80px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .sidebar__header {
          display: none;
        }

        .sidebar__title {
          font-size: 16px;
          font-weight: 700;
          color: #1a1825;
          margin: 0;
        }

        .sidebar__close {
          display: none;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .filter-group__label {
          font-size: 11px;
          font-weight: 700;
          color: #aaa;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin: 0 0 6px 0;
        }

        .filter-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          text-align: left;
          font-size: 13px;
          color: #6b6880;
          background: transparent;
          border: 1px solid transparent;
          padding: 9px 12px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-pill:hover {
          background: #f4f3f8;
          color: #534AB7;
        }

        .filter-pill.active {
          background: #EEEDFE;
          color: #534AB7;
          font-weight: 600;
          border-color: #d0cee8;
        }

        .filter-pill__icon {
          font-size: 14px;
          flex-shrink: 0;
        }

        .filter-pill__label {
          flex: 1;
        }

        .btn-clear-filters {
          background: none;
          border: 1px solid #e8e6f0;
          color: #534AB7;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-clear-filters:hover {
          border-color: #534AB7;
          background: #EEEDFE;
        }

        /* Grid Area */
        .grid-area {
          flex: 1;
        }

        .prompt-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 16px;
        }

        /* Empty State */
        .empty {
          padding: 80px 40px;
          text-align: center;
        }

        .empty__icon {
          font-size: 48px;
          margin-bottom: 16px;
        }

        .empty__title {
          font-size: 20px;
          font-weight: 600;
          color: #1a1825;
          margin-bottom: 8px;
        }

        .empty__sub {
          font-size: 14px;
          color: #6b6880;
          margin-bottom: 24px;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        .btn {
          display: inline-block;
          padding: 11px 24px;
          background: #534AB7;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn--primary {
          background: #534AB7;
        }

        .btn--primary:hover {
          background: #4a3ba0;
          transform: translateY(-1px);
        }

        .sidebar-toggle {
          display: none;
          width: 100%;
          padding: 10px 12px;
          background: #fafaf9;
          border: 1px solid #e8e6f0;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #534AB7;
          cursor: pointer;
          margin-bottom: 16px;
        }

        /* Responsive */
        @media (max-width: 840px) {
          .layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .sidebar {
            position: static;
            top: auto;
          }

          .sidebar-toggle {
            display: block;
            grid-column: 1 / -1;
          }

          .sidebar {
            display: none;
            grid-column: 1 / -1;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 10px;
            padding: 16px;
            background: #fafaf9;
            border-radius: 12px;
            border: 1px solid #e8e6f0;
          }

          .sidebar.open {
            display: flex;
          }

          .sidebar__header {
            display: flex;
            width: 100%;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 8px;
          }

          .sidebar__title {
            font-size: 14px;
          }

          .sidebar__close {
            display: block;
            background: none;
            border: none;
            font-size: 16px;
            cursor: pointer;
            color: #888;
          }

          .filter-group {
            width: 100%;
          }

          .filter-group__label {
            margin-bottom: 8px;
          }

          .filter-pill {
            width: auto;
            flex: 0 1 auto;
          }

          .btn-clear-filters {
            width: 100%;
          }
        }

        @media (max-width: 640px) {
          .page-header {
            padding: 24px 0;
          }

          .page-header__top {
            flex-direction: column;
            margin-bottom: 16px;
          }

          .page-title {
            font-size: 24px;
          }

          .prompt-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .page-header__search {
            margin-top: 16px;
          }

          .empty {
            padding: 60px 20px;
          }

          .empty__icon {
            font-size: 40px;
            margin-bottom: 12px;
          }

          .empty__title {
            font-size: 18px;
          }

          .sidebar-toggle {
            margin-bottom: 12px;
          }
        }
      `}</style>
    </>
  )
}
