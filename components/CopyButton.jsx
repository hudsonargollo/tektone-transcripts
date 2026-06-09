"use client"
import { useState } from "react"

/**
 * CopyButton — copies the prompt text to clipboard and shows feedback.
 * Props:
 *   text {string} — the full prompt text to copy
 */
export default function CopyButton({ text }) {
  const [state, setState] = useState("idle") // "idle" | "copied" | "error"

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("copied")
      setTimeout(() => setState("idle"), 2200)
    } catch {
      setState("error")
      setTimeout(() => setState("idle"), 2200)
    }
  }

  const labels = {
    idle: "Copiar prompt",
    copied: "Copiado!",
    error: "Erro ao copiar",
  }

  return (
    <>
      <button
        className={`copy-btn copy-btn--${state}`}
        onClick={handleCopy}
        aria-live="polite"
        aria-label={state === "copied" ? "Prompt copiado com sucesso" : "Copiar prompt para a área de transferência"}
      >
        <span className="copy-btn__icon" aria-hidden="true">
          {state === "copied" ? "✓" : state === "error" ? "✕" : "⎘"}
        </span>
        {labels[state]}
      </button>

      <style jsx>{`
        .copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          font-size: 14px;
          font-weight: 600;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          user-select: none;
        }
        .copy-btn:active {
          transform: scale(0.97);
        }
        .copy-btn--idle {
          background: #534AB7;
          color: #fff;
        }
        .copy-btn--idle:hover {
          background: #3C3489;
        }
        .copy-btn--copied {
          background: #0F6E56;
          color: #fff;
        }
        .copy-btn--error {
          background: #993C1D;
          color: #fff;
        }
        .copy-btn__icon {
          font-size: 16px;
          line-height: 1;
        }
      `}</style>
    </>
  )
}
