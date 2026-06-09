"use client"
import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"

/**
 * SearchBar — global search input.
 * Navigates to /biblioteca?q=... on submit or after debounce.
 * Props:
 *   defaultValue {string} — pre-filled query (from URL param)
 *   onSearch {function} — optional callback for client-side filtering
 */
export default function SearchBar({ defaultValue = "", onSearch }) {
  const [value, setValue] = useState(defaultValue)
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
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        className="search-bar__input"
        placeholder="Buscar prompts... (ex: podcast, ata, vendas)"
        value={value}
        onChange={handleChange}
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
          padding: 10px 16px;
          transition: border-color 0.15s, box-shadow 0.15s;
          width: 100%;
          max-width: 520px;
        }
        .search-bar:focus-within {
          border-color: #534AB7;
          box-shadow: 0 0 0 3px rgba(83, 74, 183, 0.1);
        }
        .search-bar__icon {
          font-size: 16px;
          opacity: 0.5;
          flex-shrink: 0;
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
        /* Remove native search clear button */
        .search-bar__input::-webkit-search-cancel-button {
          display: none;
        }
        .search-bar__clear {
          background: none;
          border: none;
          cursor: pointer;
          color: #aaa;
          font-size: 13px;
          padding: 2px 4px;
          border-radius: 4px;
          transition: color 0.1s;
        }
        .search-bar__clear:hover {
          color: #534AB7;
        }
      `}</style>
    </form>
  )
}
