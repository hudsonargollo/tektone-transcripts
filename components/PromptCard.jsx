import Link from "next/link"
import { CATEGORY_MAP } from "../lib/categories"

/**
 * Enhanced PromptCard — improved visual hierarchy and interaction.
 * Shows category, title, description, use cases preview, and tags.
 * Props: prompt object from prompts.json
 */
export default function PromptCard({ prompt }) {
  const category = CATEGORY_MAP[prompt.category]
  const isFeatured = prompt.featured

  return (
    <Link href={`/prompts/${prompt.slug}`} className="prompt-card">
      <div className="prompt-card__top">
        <div className="prompt-card__header">
          <span className="prompt-card__badge">{category?.label ?? prompt.categoryLabel}</span>
          {isFeatured && (
            <span className="prompt-card__featured" title="Destacado">⭐</span>
          )}
        </div>
        <h3 className="prompt-card__title">{prompt.title}</h3>
      </div>

      <p className="prompt-card__desc">{prompt.description}</p>

      <div className="prompt-card__usecases">
        <span className="prompt-card__label">Casos de uso:</span>
        <ul className="prompt-card__list">
          {prompt.useCases.slice(0, 2).map((useCase, idx) => (
            <li key={idx}>{useCase}</li>
          ))}
          {prompt.useCases.length > 2 && <li className="more">+{prompt.useCases.length - 2}</li>}
        </ul>
      </div>

      <div className="prompt-card__footer">
        <div className="prompt-card__tags">
          {prompt.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="prompt-card__tag">
              {tag}
            </span>
          ))}
          {prompt.tags.length > 2 && (
            <span className="prompt-card__tag more">+{prompt.tags.length - 2}</span>
          )}
        </div>
        <span className="prompt-card__cta" aria-hidden="true">Ver →</span>
      </div>

      <style jsx>{`
        .prompt-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: #fff;
          border: 1px solid #e8e6f0;
          border-radius: 12px;
          padding: 20px;
          text-decoration: none;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .prompt-card::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 3px;
          width: 0;
          background: #534AB7;
          transition: width 0.2s;
        }

        .prompt-card:hover {
          border-color: #534AB7;
          box-shadow: 0 4px 12px rgba(83, 74, 183, 0.12);
          transform: translateY(-2px);
        }

        .prompt-card:hover::before {
          width: 100%;
        }

        .prompt-card__top {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .prompt-card__header {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .prompt-card__badge {
          font-size: 11px;
          font-weight: 600;
          color: #534AB7;
          background: #EEEDFE;
          padding: 4px 10px;
          border-radius: 20px;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }

        .prompt-card__featured {
          font-size: 13px;
          line-height: 1;
          opacity: 0.8;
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
        }

        .prompt-card__usecases {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 10px;
          background: #fafaf9;
          border-radius: 8px;
          border-left: 2px solid #EEEDFE;
        }

        .prompt-card__label {
          font-size: 11px;
          font-weight: 600;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .prompt-card__list {
          list-style: none;
          padding: 0;
          margin: 0;
          font-size: 12px;
          color: #6b6880;
          line-height: 1.5;
        }

        .prompt-card__list li {
          margin: 2px 0;
        }

        .prompt-card__list li.more {
          color: #534AB7;
          font-weight: 500;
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

        .prompt-card__tag {
          font-size: 11px;
          color: #888;
          background: #f4f3f8;
          padding: 3px 8px;
          border-radius: 20px;
          white-space: nowrap;
        }

        .prompt-card__tag.more {
          color: #534AB7;
          font-weight: 500;
        }

        .prompt-card__cta {
          font-size: 14px;
          font-weight: 500;
          color: #534AB7;
          opacity: 0.6;
          transition: opacity 0.2s;
          flex-shrink: 0;
        }

        .prompt-card:hover .prompt-card__cta {
          opacity: 1;
        }

        @media (max-width: 640px) {
          .prompt-card {
            padding: 16px;
            gap: 10px;
          }

          .prompt-card__title {
            font-size: 14px;
          }

          .prompt-card__desc {
            font-size: 12px;
          }

          .prompt-card__usecases {
            padding: 8px;
          }
        }
      `}</style>
    </Link>
  )
}
