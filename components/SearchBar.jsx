"use client"
import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"

/**
 * Enhanced SearchBar — improved UX with better visual feedback.
 * Supports search by title, description, tags, and use cases.
 * Props:
 *   defaultValue {string} — pre-filled query (from URL param)
 *   onSearch {function} — optional callback for client-side filtering
 */
export default function SearchBar({ defaultValue = "", onSearch }) {
  const [value, setValue] = useState(defaultValue)
  const [isFocused, setIsFocused] = useState(false)
  const router = useRouter()

  const handleChange = useCallback(
    (e) => {
      const v = e.target.value
      setValue(v)
      if (onSearch) onSearch(v)
    },
    [onSearch]
  )

  function handleSubmit(e) {
    e.preventDefault()
    if (value.trim()) {
      router.push(`/biblioteca?q=${encodeURIComponent(value.trim())}`)
    } else {
      router.push("/biblioteca")
    }
  }

  return (
    <form
      className={`search-bar ${isFocused ? 'focused' : ''} ${value ? 'has-value' : ''}`}
      onSubmit={handleSubmit}
      role="search"
    >
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        className="search-bar__input"
        placeholder="Buscar por tipo, use case, tag... (ex: podcast, ata, vendas)"
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        aria-label="Buscar prompts na biblioteca"
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => {
            setValue("")
            if (onSearch) onSearch("")
          }}
          aria-label="Limpar busca"
        >
          ✕
        </button>
      )}

      <style jsx>{`
        .search-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fff;
          border: 1.5px solid #e8e6f0;
          border-radius: 10px;
          padding: 11px 16px;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          width: 100%;
          max-width: 520px;
        }

        .search-bar.focused {
          border-color: #534AB7;
          box-shadow: 0 0 0 3px rgba(83, 74, 183, 0.1);
        }

        .search-bar.has-value {
          border-color: #534AB7;
        }

        .search-bar__icon {
          font-size: 16px;
          opacity: 0.5;
          flex-shrink: 0;
          transition: opacity 0.2s;
        }

        .search-bar.focused .search-bar__icon {
          opacity: 0.8;
        }

        .search-bar__input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 14px;
          color: #1a1825;
          background: transparent;
          min-width: 0;
        }

        .search-bar__input::placeholder {
          color: #aaa;
        }

        .search-bar__input::-webkit-search-cancel-button {
          display: none;
        }

        .search-bar__clear {
          background: none;
          border: none;
          cursor: pointer;
          color: #aaa;
          font-size: 14px;
          padding: 2px 4px;
          border-radius: 4px;
          transition: color 0.2s;
          flex-shrink: 0;
        }

        .search-bar__clear:hover {
          color: #534AB7;
        }

        @media (max-width: 640px) {
          .search-bar {
            max-width: none;
            padding: 10px 12px;
          }

          .search-bar__input {
            font-size: 13px;
          }

          .search-bar__input::placeholder {
            font-size: 12px;
          }
        }
      `}</style>
    </form>
  )
}
