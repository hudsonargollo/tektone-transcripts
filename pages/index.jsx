import Head from "next/head"
import Link from "next/link"
import { getFeaturedPrompts } from "../lib/prompts"
import { CATEGORIES } from "../lib/categories"
import PromptCard from "../components/PromptCard"
import SearchBar from "../components/SearchBar"

export async function getStaticProps() {
  const featured = getFeaturedPrompts(6)
  return { props: { featured }, revalidate: 3600 }
}

export default function Home({ featured }) {
  return (
    <>
      <Head>
        <title>TektoneTranscripts AI Prompts — Biblioteca de Prompts Profissionais</title>
        <meta
          name="description"
          content="Biblioteca com 16+ prompts otimizados para transformar transcrições em resultados acionáveis com IA. Reuniões, podcasts, vendas, pesquisa, processos jurídicos e mais."
        />
      </Head>

      <main>
        {/* ── Hero ─────────────────────────────────────── */}
        <section className="hero">
          <div className="hero__bg"></div>
          <div className="hero__inner">
            <div className="hero__badge">✨ Agora com 16+ prompts profissionais</div>
            <h1 className="hero__title">
              Transforme transcrições em <em>decisões acionáveis</em> com IA
            </h1>
            <p className="hero__sub">
              Biblioteca pronta para usar com prompts otimizados para reuniões, podcasts, entrevistas, chamadas de vendas, pesquisa, inteligência competitiva e processos jurídicos.
            </p>
            <div className="hero__actions">
              <SearchBar />
            </div>
            <div className="hero__cta-row">
              <Link href="/biblioteca" className="btn btn--primary">
                Explorar biblioteca completa
              </Link>
              <Link href="/biblioteca?categoria=content-marketing" className="btn btn--secondary">
                Marketing de conteúdo
              </Link>
            </div>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────── */}
        <section className="stats">
          <div className="container">
            <div className="stats__grid">
              <div className="stat">
                <div className="stat__value">16+</div>
                <div className="stat__label">Prompts Profissionais</div>
              </div>
              <div className="stat">
                <div className="stat__value">5</div>
                <div className="stat__label">Categorias</div>
              </div>
              <div className="stat">
                <div className="stat__value">100%</div>
                <div className="stat__label">Português (PT-BR)</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Featured Prompts ──────────────────────── */}
        <section className="section featured-section">
          <div className="container">
            <div className="section__header">
              <h2 className="section__title">Destaque da comunidade</h2>
              <p className="section__subtitle">Os prompts mais usados e efetivos</p>
            </div>
            <div className="prompt-grid">
              {featured.map((p) => (
                <PromptCard key={p.slug} prompt={p} />
              ))}
            </div>
            <div className="section__cta">
              <Link href="/biblioteca" className="btn btn--outline">
                Ver todos os prompts →
              </Link>
            </div>
          </div>
        </section>

        {/* ── Categories ───────────────────────────────── */}
        <section className="section categories-section">
          <div className="container">
            <div className="section__header">
              <h2 className="section__title">Navegue por categoria</h2>
              <p className="section__subtitle">Encontre prompts específicos para seu caso de uso</p>
            </div>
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
                  <div className="cat-card__content">
                    <p className="cat-card__label">{cat.label}</p>
                    <p className="cat-card__count">{cat.count} prompts</p>
                  </div>
                  <span className="cat-card__arrow" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Value Props ───────────────────────────── */}
        <section className="section benefits-section">
          <div className="container">
            <h2 className="section__title">Por que usar</h2>
            <div className="benefits-grid">
              <div className="benefit">
                <div className="benefit__icon">⚡</div>
                <h3>Pronto para usar</h3>
                <p>Copie, cole e comece. Sem configuração complexa.</p>
              </div>
              <div className="benefit">
                <div className="benefit__icon">🎯</div>
                <h3>Resultados estruturados</h3>
                <p>Outputs em JSON, CSV ou Markdown pronto para integrar.</p>
              </div>
              <div className="benefit">
                <div className="benefit__icon">🌍</div>
                <h3>100% em português</h3>
                <p>Otimizados para contexto brasileiro e LATAM.</p>
              </div>
              <div className="benefit">
                <div className="benefit__icon">🔄</div>
                <h3>Reutilizável</h3>
                <p>Funciona com ChatGPT, Claude, Gemini e qualquer LLM.</p>
              </div>
              <div className="benefit">
                <div className="benefit__icon">📊</div>
                <h3>Testado em produção</h3>
                <p>Prompts refinados com feedback de usuários reais.</p>
              </div>
              <div className="benefit">
                <div className="benefit__icon">🚀</div>
                <h3>Sempre atualizado</h3>
                <p>Novos prompts adicionados regularmente à biblioteca.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Section ───────────────────────────── */}
        <section className="section cta-section">
          <div className="container">
            <div className="cta-card">
              <h2>Pronto para começar?</h2>
              <p>Explore a biblioteca completa com filtros por categoria, use case e tags.</p>
              <Link href="/biblioteca" className="btn btn--primary btn--large">
                Acessar biblioteca
              </Link>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        /* Hero */
        .hero {
          position: relative;
          background: linear-gradient(135deg, #fafaf9 0%, #fff 100%);
          border-bottom: 1px solid #e8e6f0;
          padding: 72px 24px 56px;
          text-align: center;
          overflow: hidden;
        }

        .hero__bg {
          position: absolute;
          top: -40%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(83, 74, 183, 0.03) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .hero__inner {
          position: relative;
          z-index: 1;
          max-width: 640px;
          margin: 0 auto;
        }

        .hero__badge {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          color: #534AB7;
          background: #EEEDFE;
          padding: 6px 14px;
          border-radius: 20px;
          margin-bottom: 20px;
          letter-spacing: 0.04em;
        }

        .hero__title {
          font-size: clamp(28px, 5vw, 44px);
          font-weight: 700;
          color: #1a1825;
          line-height: 1.25;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }

        .hero__title em {
          font-style: normal;
          color: #534AB7;
          background: linear-gradient(135deg, #534AB7, #6d5fb3);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero__sub {
          font-size: 16px;
          color: #6b6880;
          line-height: 1.7;
          margin-bottom: 32px;
        }

        .hero__actions {
          display: flex;
          justify-content: center;
          margin-bottom: 24px;
        }

        .hero__cta-row {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        /* Stats */
        .stats {
          background: #fff;
          border-bottom: 1px solid #e8e6f0;
          padding: 40px 24px;
        }

        .stats__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 24px;
          max-width: 600px;
          margin: 0 auto;
        }

        .stat {
          text-align: center;
        }

        .stat__value {
          font-size: 28px;
          font-weight: 700;
          color: #534AB7;
          line-height: 1;
        }

        .stat__label {
          font-size: 12px;
          color: #6b6880;
          margin-top: 6px;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        /* Sections */
        .section {
          padding: 56px 0;
        }

        .container {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .section__header {
          text-align: center;
          margin-bottom: 40px;
        }

        .section__title {
          font-size: 24px;
          font-weight: 700;
          color: #1a1825;
          margin-bottom: 8px;
        }

        .section__subtitle {
          font-size: 14px;
          color: #6b6880;
          margin: 0;
        }

        .section__cta {
          margin-top: 40px;
          text-align: center;
        }

        /* Featured Section */
        .featured-section {
          background: #fff;
        }

        .prompt-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        /* Categories Section */
        .categories-section {
          background: #fafaf9;
        }

        .cat-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .cat-card:hover {
          border-color: #534AB7;
          background: #fff;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(83, 74, 183, 0.12);
        }

        .cat-card__icon {
          font-size: 24px;
          flex-shrink: 0;
          line-height: 1;
        }

        .cat-card__content {
          flex: 1;
          min-width: 0;
        }

        .cat-card__label {
          font-size: 14px;
          font-weight: 600;
          color: #1a1825;
          margin: 0;
        }

        .cat-card__count {
          font-size: 12px;
          color: #888;
          margin: 2px 0 0 0;
        }

        .cat-card__arrow {
          color: #534AB7;
          opacity: 0.6;
          transition: opacity 0.2s;
          flex-shrink: 0;
          font-size: 16px;
        }

        .cat-card:hover .cat-card__arrow {
          opacity: 1;
        }

        /* Benefits */
        .benefits-section {
          background: #fff;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
        }

        .benefit {
          text-align: center;
          padding: 24px;
          background: #fafaf9;
          border-radius: 12px;
          border: 1px solid #e8e6f0;
          transition: all 0.2s;
        }

        .benefit:hover {
          border-color: #534AB7;
          background: #fff;
          transform: translateY(-2px);
        }

        .benefit__icon {
          font-size: 32px;
          margin-bottom: 12px;
          line-height: 1;
        }

        .benefit h3 {
          font-size: 14px;
          font-weight: 600;
          color: #1a1825;
          margin-bottom: 8px;
        }

        .benefit p {
          font-size: 12px;
          color: #6b6880;
          line-height: 1.6;
          margin: 0;
        }

        /* CTA Section */
        .cta-section {
          background: linear-gradient(135deg, #534AB7 0%, #6d5fb3 100%);
        }

        .cta-card {
          text-align: center;
          padding: 48px 24px;
          color: #fff;
        }

        .cta-card h2 {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .cta-card p {
          font-size: 16px;
          opacity: 0.9;
          margin-bottom: 24px;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }

        /* Buttons */
        .btn {
          display: inline-block;
          padding: 11px 24px;
          font-size: 14px;
          font-weight: 600;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          border: none;
          cursor: pointer;
        }

        .btn--primary {
          background: #534AB7;
          color: #fff;
        }

        .btn--primary:hover {
          background: #4a3ba0;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(83, 74, 183, 0.25);
        }

        .btn--secondary {
          background: transparent;
          color: #534AB7;
          border: 1.5px solid #534AB7;
        }

        .btn--secondary:hover {
          background: #534AB7;
          color: #fff;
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

        .btn--large {
          padding: 14px 32px;
          font-size: 15px;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .hero {
            padding: 48px 16px 40px;
          }

          .hero__title {
            font-size: 28px;
          }

          .hero__sub {
            font-size: 14px;
            margin-bottom: 24px;
          }

          .hero__cta-row {
            flex-direction: column;
          }

          .hero__cta-row .btn {
            width: 100%;
          }

          .prompt-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .cat-grid {
            grid-template-columns: 1fr;
          }

          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .stat__value {
            font-size: 24px;
          }

          .section {
            padding: 40px 0;
          }
        }
      `}</style>
    </>
  )
}
