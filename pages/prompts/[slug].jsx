import Head from "next/head"
import Link from "next/link"
import { getAllPromptSlugs, getPromptBySlug, getPrompts } from "../../lib/prompts"
import CopyButton from "../../components/CopyButton"

export async function getStaticPaths() {
  const slugs = getAllPromptSlugs()
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const prompt = getPromptBySlug(params.slug)
  if (!prompt) return { notFound: true }

  // Related: same category, different slug, max 3
  const related = getPrompts(prompt.category)
    .filter((p) => p.slug !== prompt.slug)
    .slice(0, 3)

  return { props: { prompt, related } }
}

export default function PromptPage({ prompt, related }) {
  // Highlight [VARIÁVEIS] in the prompt text
  function highlightVars(text) {
    return text.split(/(\[[^\]]+\])/).map((part, i) =>
      /^\[.+\]$/.test(part) ? (
        <mark key={i} className="var-mark">{part}</mark>
      ) : (
        part
      )
    )
  }

  return (
    <>
      <Head>
        <title>{prompt.title} — TektoneTranscripts AI Prompts</title>
        <meta name="description" content={prompt.description} />
      </Head>

      <div className="page">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Navegação">
          <Link href="/">Início</Link>
          <span aria-hidden="true"> / </span>
          <Link href={`/biblioteca?categoria=${prompt.category}`}>{prompt.categoryLabel}</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{prompt.title}</span>
        </nav>

        <div className="container">
          <div className="layout">
            {/* Main content */}
            <article className="main">
              {/* Header */}
              <header className="prompt-header">
                <span className="category-badge">{prompt.categoryLabel}</span>
                <h1 className="prompt-title">{prompt.title}</h1>
                <p className="prompt-desc">{prompt.description}</p>
              </header>

              {/* Use cases */}
              <section className="meta-section">
                <h2 className="meta-label">Quando usar</h2>
                <ul className="use-cases">
                  {prompt.useCases.map((uc, i) => (
                    <li key={i} className="use-case">
                      <span className="use-case__dot" aria-hidden="true">▸</span>
                      {uc}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Tags */}
              <div className="tags">
                {prompt.tags.map((tag) => (
                  <Link key={tag} href={`/biblioteca?q=${encodeURIComponent(tag)}`} className="tag">
                    {tag}
                  </Link>
                ))}
              </div>

              {/* Prompt block */}
              <section className="prompt-block">
                <div className="prompt-block__header">
                  <h2 className="meta-label" id="prompt-heading">Prompt</h2>
                  <CopyButton text={prompt.prompt} />
                </div>
                <pre
                  className="prompt-code"
                  aria-labelledby="prompt-heading"
                  tabIndex={0}
                >
                  <code>{highlightVars(prompt.prompt)}</code>
                </pre>
                <p className="prompt-hint">
                  💡 Substitua os campos em <mark className="var-mark">[COLCHETES]</mark> com seus dados antes de usar.
                </p>
              </section>
            </article>

            {/* Sidebar — related prompts */}
            {related.length > 0 && (
              <aside className="sidebar">
                <h3 className="sidebar__title">Prompts relacionados</h3>
                <div className="related-list">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/prompts/${r.slug}`} className="related-card">
                      <p className="related-card__title">{r.title}</p>
                      <p className="related-card__desc">{r.description}</p>
                    </Link>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #fafaf9;
        }
        .breadcrumb {
          padding: 14px 24px;
          font-size: 13px;
          color: #888;
          background: #fff;
          border-bottom: 1px solid #e8e6f0;
        }
        .breadcrumb a {
          color: #534AB7;
          text-decoration: none;
        }
        .breadcrumb a:hover { text-decoration: underline; }

        .container {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .layout {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 40px;
          padding: 40px 0 72px;
          align-items: start;
        }
        @media (max-width: 780px) {
          .layout { grid-template-columns: 1fr; }
        }

        /* Main */
        .prompt-header {
          margin-bottom: 32px;
        }
        .category-badge {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          color: #534AB7;
          background: #EEEDFE;
          padding: 4px 12px;
          border-radius: 20px;
          margin-bottom: 14px;
        }
        .prompt-title {
          font-size: clamp(22px, 4vw, 30px);
          font-weight: 700;
          color: #1a1825;
          line-height: 1.25;
          margin-bottom: 12px;
          letter-spacing: -0.3px;
        }
        .prompt-desc {
          font-size: 16px;
          color: #6b6880;
          line-height: 1.7;
        }

        .meta-section {
          margin-bottom: 24px;
        }
        .meta-label {
          font-size: 12px;
          font-weight: 700;
          color: #aaa;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .use-cases {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .use-case {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          color: #4a4760;
          line-height: 1.5;
        }
        .use-case__dot {
          color: #534AB7;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 32px;
        }
        .tag {
          font-size: 12px;
          color: #6b6880;
          background: #f0eef8;
          padding: 4px 12px;
          border-radius: 20px;
          text-decoration: none;
          transition: background 0.12s, color 0.12s;
        }
        .tag:hover {
          background: #EEEDFE;
          color: #534AB7;
        }

        /* Prompt block */
        .prompt-block {
          background: #fff;
          border: 1px solid #e8e6f0;
          border-radius: 14px;
          overflow: hidden;
        }
        .prompt-block__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid #e8e6f0;
          background: #fafaf9;
        }
        .prompt-block__header .meta-label {
          margin-bottom: 0;
        }
        .prompt-code {
          padding: 24px 20px;
          font-family: "SF Mono", "Fira Code", "Consolas", monospace;
          font-size: 13px;
          line-height: 1.8;
          color: #2d2b3d;
          white-space: pre-wrap;
          word-break: break-word;
          margin: 0;
          overflow-x: auto;
          background: #fff;
        }
        :global(.var-mark) {
          background: #EEEDFE;
          color: #534AB7;
          border-radius: 3px;
          padding: 0 2px;
          font-style: normal;
          font-weight: 600;
        }
        .prompt-hint {
          font-size: 13px;
          color: #888;
          padding: 12px 20px;
          border-top: 1px solid #f0eef8;
          margin: 0;
          background: #fafaf9;
        }

        /* Sidebar */
        .sidebar__title {
          font-size: 14px;
          font-weight: 700;
          color: #1a1825;
          margin-bottom: 16px;
        }
        .related-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .related-card {
          display: block;
          background: #fff;
          border: 1px solid #e8e6f0;
          border-radius: 10px;
          padding: 14px 16px;
          text-decoration: none;
          transition: border-color 0.15s;
        }
        .related-card:hover {
          border-color: #534AB7;
        }
        .related-card__title {
          font-size: 13px;
          font-weight: 600;
          color: #1a1825;
          margin: 0 0 4px;
          line-height: 1.4;
        }
        .related-card__desc {
          font-size: 12px;
          color: #888;
          margin: 0;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  )
}
