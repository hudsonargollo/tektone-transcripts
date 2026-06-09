import Head from "next/head"
import Link from "next/link"
import { getFeaturedPrompts } from "../lib/prompts"
import { CATEGORIES } from "../lib/categories"
import PromptCard from "../components/PromptCard"
import SearchBar from "../components/SearchBar"

export async function getStaticProps() {
  const featured = getFeaturedPrompts(4)
  return { props: { featured } }
}

export default function Home({ featured }) {
  return (
    <>
      <Head>
        <title>TektoneTranscripts AI Prompts — Biblioteca de Prompts Profissionais</title>
        <meta
          name="description"
          content="Mais de 120 prompts otimizados para transformar transcrições em resultados acionáveis com IA. Reuniões, podcasts, chamadas de vendas, processos jurídicos e mais."
        />
      </Head>

      <main>
        {/* ── Hero ─────────────────────────────────────── */}
        <section className="hero">
          <div className="hero__inner">
            <p className="hero__eyebrow">+120 prompts profissionais</p>
            <h1 className="hero__title">
              Transforme transcrições em{" "}
              <em>resultados acionáveis</em> com IA
            </h1>
            <p className="hero__sub">
              Uma biblioteca pronta para uso com prompts otimizados para reuniões, podcasts,
              entrevistas, chamadas de vendas, processos jurídicos e muito mais.
            </p>
            <div className="hero__actions">
              <SearchBar />
              <Link href="/biblioteca" className="hero__cta">
                Ver todos os prompts →
              </Link>
            </div>
          </div>
        </section>

        {/* ── Categorias ───────────────────────────────── */}
        <section className="section">
          <div className="container">
            <h2 className="section__title">Categorias</h2>
            <div className="cat-grid">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/biblioteca?categoria=${cat.slug}`}
                  className="cat-card"
                >
                  <span className="cat-card__icon" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <div>
                    <p className="cat-card__label">{cat.label}</p>
                    <p className="cat-card__count">{cat.count} prompts</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Destaques ────────────────────────────────── */}
        <section className="section section--alt">
          <div className="container">
            <h2 className="section__title">Escolhas dos editores</h2>
            <div className="prompt-grid">
              {featured.map((p) => (
                <PromptCard key={p.slug} prompt={p} />
              ))}
            </div>
            <div className="section__cta">
              <Link href="/biblioteca" className="btn btn--outline">
                Ver biblioteca completa →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        /* Hero */
        .hero {
          background: #fafaf9;
          border-bottom: 1px solid #e8e6f0;
          padding: 72px 24px 56px;
          text-align: center;
        }
        .hero__inner {
          max-width: 640px;
          margin: 0 auto;
        }
        .hero__eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          color: #534AB7;
          background: #EEEDFE;
          padding: 4px 12px;
          border-radius: 20px;
          margin-bottom: 20px;
          letter-spacing: 0.04em;
        }
        .hero__title {
          font-size: clamp(28px, 5vw, 40px);
          font-weight: 700;
          color: #1a1825;
          line-height: 1.25;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }
        .hero__title em {
          font-style: normal;
          color: #534AB7;
        }
        .hero__sub {
          font-size: 16px;
          color: #6b6880;
          line-height: 1.7;
          margin-bottom: 32px;
        }
        .hero__actions {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }
        .hero__cta {
          font-size: 14px;
          color: #534AB7;
          text-decoration: none;
          font-weight: 500;
        }
        .hero__cta:hover {
          text-decoration: underline;
        }

        /* Sections */
        .section {
          padding: 56px 0;
        }
        .section--alt {
          background: #fafaf9;
          border-top: 1px solid #e8e6f0;
        }
        .container {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .section__title {
          font-size: 20px;
          font-weight: 600;
          color: #1a1825;
          margin-bottom: 24px;
        }
        .section__cta {
          margin-top: 32px;
          text-align: center;
        }

        /* Category grid */
        .cat-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 12px;
        }
        .cat-card {
          display: flex;
          align-items: center;
          gap: 14px;
          background: #fff;
          border: 1px solid #e8e6f0;
          border-radius: 12px;
          padding: 18px 20px;
          text-decoration: none;
          transition: border-color 0.15s;
        }
        .cat-card:hover {
          border-color: #534AB7;
        }
        .cat-card__icon {
          font-size: 24px;
          flex-shrink: 0;
        }
        .cat-card__label {
          font-size: 14px;
          font-weight: 600;
          color: #1a1825;
          margin: 0 0 2px;
        }
        .cat-card__count {
          font-size: 12px;
          color: #888;
          margin: 0;
        }

        /* Prompt grid */
        .prompt-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 14px;
        }

        /* Shared button */
        .btn {
          display: inline-block;
          padding: 11px 24px;
          font-size: 14px;
          font-weight: 600;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.15s;
        }
        .btn--outline {
          border: 1.5px solid #534AB7;
          color: #534AB7;
          background: transparent;
        }
        .btn--outline:hover {
          background: #534AB7;
          color: #fff;
        }
      `}</style>
    </>
  )
}
