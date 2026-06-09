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
  // router.query is empty on first render in static export — wait for isReady
  const q = router.isReady ? (router.query.q || "") : ""
  const categoria = router.isReady ? (router.query.categoria || "") : ""

  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("")

  // Sync state once router is hydrated, and on subsequent query changes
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
        p.tags.some((t) => t.toLowerCase().includes(sq))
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

  return (
    <>
      <Head>
        <title>Biblioteca de Prompts — TektoneTranscripts AI Prompts</title>
        <meta name="description" content="Navegue por mais de 120 prompts profissionais para transformar transcrições em resultados com IA." />
      </Head>

      <div className="page">
        {/* Header */}
        <div className="page-header">
          <div className="container">
            <h1 className="page-title">Biblioteca de Prompts</h1>
            <div className="page-header__row">
              <SearchBar defaultValue={search} onSearch={handleSearch} />
              <span className="result-count">
                {filtered.length} prompt{filtered.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>

        <div className="container layout">
          {/* Sidebar */}
          <aside className="sidebar">
            <p className="sidebar__label">Categoria</p>
            <button
              className={`sidebar__pill ${!activeCategory ? "active" : ""}`}
              onClick={() => selectCategory("")}
            >
              Todos
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                className={`sidebar__pill ${activeCategory === cat.slug ? "active" : ""}`}
                onClick={() => selectCategory(cat.slug)}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </aside>

          {/* Grid */}
          <section className="grid-area">
            {filtered.length === 0 ? (
              <div className="empty">
                <p className="empty__title">Nenhum prompt encontrado</p>
                <p className="empty__sub">Tente outros termos ou limpe os filtros.</p>
                <button className="btn btn--primary" onClick={() => { setSearch(""); setActiveCategory("") }}>
                  Limpar filtros
                </button>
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
        .page-header {
          background: #fff;
          border-bottom: 1px solid #e8e6f0;
          padding: 32px 0 20px;
        }
        .container {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .page-title {
          font-size: 22px;
          font-weight: 700;
          color: #1a1825;
          margin-bottom: 16px;
        }
        .page-header__row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .result-count {
          font-size: 13px;
          color: #888;
          white-space: nowrap;
        }
        .layout {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 32px;
          padding-top: 32px;
          padding-bottom: 56px;
          align-items: start;
        }
        @media (max-width: 680px) {
          .layout {
            grid-template-columns: 1fr;
          }
          .sidebar {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .sidebar__label { width: 100%; }
        }
        .sidebar__label {
          font-size: 11px;
          font-weight: 700;
          color: #aaa;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 10px;
        }
        .sidebar__pill {
          display: block;
          width: 100%;
          text-align: left;
          font-size: 13px;
          color: #4a4760;
          background: none;
          border: none;
          padding: 8px 12px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.12s;
          margin-bottom: 2px;
        }
        .sidebar__pill:hover {
          background: #f4f3f8;
        }
        .sidebar__pill.active {
          background: #EEEDFE;
          color: #534AB7;
          font-weight: 600;
        }
        .prompt-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 14px;
        }
        .empty {
          padding: 64px 0;
          text-align: center;
        }
        .empty__title {
          font-size: 18px;
          font-weight: 600;
          color: #1a1825;
          margin-bottom: 8px;
        }
        .empty__sub {
          font-size: 14px;
          color: #888;
          margin-bottom: 24px;
        }
        .btn--primary {
          display: inline-block;
          padding: 10px 20px;
          background: #534AB7;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }
        .btn--primary:hover {
          background: #3C3489;
        }
      `}</style>
    </>
  )
}
