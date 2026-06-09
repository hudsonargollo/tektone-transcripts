import Link from "next/link"
import { CATEGORY_MAP } from "../lib/categories"

/**
 * PromptCard — used in the library listing and search results.
 * Props: prompt object from prompts.json
 */
export default function PromptCard({ prompt }) {
  const category = CATEGORY_MAP[prompt.category]

  return (
    <Link href={`/prompts/${prompt.slug}`} className="prompt-card">
      <div className="prompt-card__header">
        <span className="prompt-card__tag">{category?.label ?? prompt.categoryLabel}</span>
      </div>
      <h3 className="prompt-card__title">{prompt.title}</h3>
      <p className="prompt-card__desc">{prompt.description}</p>
      <div className="prompt-card__footer">
        <div className="prompt-card__tags">
          {prompt.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="prompt-card__chip">
              {tag}
            </span>
          ))}
        </div>
        <span className="prompt-card__arrow" aria-hidden="true">→</span>
      </div>

      <style jsx>{`
        .prompt-card {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: #fff;
          border: 1px solid #e8e6f0;
          border-radius: 12px;
          padding: 20px;
          text-decoration: none;
          transition: border-color 0.15s, box-shadow 0.15s;
          cursor: pointer;
        }
        .prompt-card:hover {
          border-color: #534AB7;
          box-shadow: 0 0 0 3px rgba(83, 74, 183, 0.08);
        }
        .prompt-card__header {
          display: flex;
          align-items: center;
        }
        .prompt-card__tag {
          font-size: 11px;
          font-weight: 600;
          color: #534AB7;
          background: #EEEDFE;
          padding: 3px 10px;
          border-radius: 20px;
          letter-spacing: 0.02em;
        }
        .prompt-card__title {
          font-size: 15px;
          font-weight: 600;
          color: #1a1825;
          line-height: 1.4;
          margin: 0;
        }
        .prompt-card__desc {
          font-size: 13px;
          color: #6b6880;
          line-height: 1.6;
          margin: 0;
          flex: 1;
        }
        .prompt-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 4px;
        }
        .prompt-card__tags {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .prompt-card__chip {
          font-size: 11px;
          color: #888;
          background: #f4f3f8;
          padding: 2px 8px;
          border-radius: 20px;
        }
        .prompt-card__arrow {
          font-size: 16px;
          color: #534AB7;
          opacity: 0.6;
          transition: opacity 0.15s;
        }
        .prompt-card:hover .prompt-card__arrow {
          opacity: 1;
        }
      `}</style>
    </Link>
  )
}
