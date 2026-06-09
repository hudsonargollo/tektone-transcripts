import Link from "next/link"
import { useRouter } from "next/router"

export default function Layout({ children }) {
  const router = useRouter()

  return (
    <>
      <div className="layout-root">
        <header className="header">
          <div className="header__inner">
            <Link href="/" className="logo">
              <span className="logo__brand">Tektone</span>
              <span className="logo__accent">Transcripts</span>
            </Link>
            <nav className="nav" aria-label="Navegação principal">
              <Link href="/biblioteca" className={`nav__link ${router.pathname === "/biblioteca" ? "active" : ""}`}>
                Biblioteca
              </Link>
              <Link href="/biblioteca?categoria=content-marketing" className="nav__link">
                Marketing
              </Link>
              <Link href="/biblioteca?categoria=executive-business" className="nav__link">
                Negócios
              </Link>
              <Link href="/biblioteca?categoria=legal-professional" className="nav__link">
                Jurídico
              </Link>
            </nav>
          </div>
        </header>

        <div className="content">{children}</div>

        <footer className="footer">
          <div className="footer__inner">
            <p className="footer__copy">
              © {new Date().getFullYear()} TektoneTranscripts AI Prompts — Biblioteca de prompts em PT-BR
            </p>
            <div className="footer__links">
              <Link href="/biblioteca">Ver todos os prompts</Link>
              {" · "}
              <Link href="/">Início</Link>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        .layout-root {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .content {
          flex: 1;
        }
        .header {
          background: #fff;
          border-bottom: 1px solid #e8e6f0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .header__inner {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 24px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .logo {
          text-decoration: none;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: -0.3px;
          flex-shrink: 0;
        }
        .logo__brand {
          color: #1a1825;
        }
        .logo__accent {
          color: #534AB7;
        }
        .nav {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav__link {
          font-size: 13px;
          color: #6b6880;
          text-decoration: none;
          padding: 6px 12px;
          border-radius: 6px;
          transition: background 0.12s, color 0.12s;
        }
        .nav__link:hover,
        .nav__link.active {
          background: #f4f3f8;
          color: #1a1825;
        }
        @media (max-width: 600px) {
          .nav { display: none; }
        }

        .footer {
          background: #fafaf9;
          border-top: 1px solid #e8e6f0;
          padding: 24px;
        }
        .footer__inner {
          max-width: 1080px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .footer__copy {
          font-size: 12px;
          color: #aaa;
          margin: 0;
        }
        .footer__links {
          font-size: 12px;
          color: #aaa;
        }
        .footer__links a {
          color: #534AB7;
          text-decoration: none;
        }
        .footer__links a:hover {
          text-decoration: underline;
        }
      `}</style>
    </>
  )
}
