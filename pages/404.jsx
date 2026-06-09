import Head from "next/head"
import Link from "next/link"

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Página não encontrada — TektoneTranscripts</title>
      </Head>
      <div style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px 24px",
        gap: "16px",
      }}>
        <p style={{ fontSize: "48px", lineHeight: 1 }}>🔍</p>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#1a1825" }}>
          Página não encontrada
        </h1>
        <p style={{ fontSize: "15px", color: "#6b6880", maxWidth: "360px", lineHeight: 1.6 }}>
          O prompt ou página que você buscou não existe. Tente navegar pela biblioteca.
        </p>
        <Link
          href="/biblioteca"
          style={{
            marginTop: "8px",
            padding: "10px 24px",
            background: "#534AB7",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Ver biblioteca de prompts
        </Link>
      </div>
    </>
  )
}
