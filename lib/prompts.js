import prompts from "../data/prompts.json"

/**
 * Returns all prompts, optionally filtered by category slug.
 * @param {string} [categorySlug]
 * @returns {Array}
 */
export function getPrompts(categorySlug) {
  if (!categorySlug) return prompts
  return prompts.filter((p) => p.category === categorySlug)
}

/**
 * Returns a single prompt by its slug, or null if not found.
 * @param {string} slug
 * @returns {Object|null}
 */
export function getPromptBySlug(slug) {
  return prompts.find((p) => p.slug === slug) ?? null
}

/**
 * Returns all unique category slugs present in the data.
 * Useful for getStaticPaths.
 * @returns {string[]}
 */
export function getAllCategorySlugs() {
  return [...new Set(prompts.map((p) => p.category))]
}

/**
 * Returns all prompt slugs for getStaticPaths.
 * @returns {string[]}
 */
export function getAllPromptSlugs() {
  return prompts.map((p) => p.slug)
}

/**
 * Returns featured prompts (featured: true).
 * @param {number} [limit=4]
 * @returns {Array}
 */
export function getFeaturedPrompts(limit = 4) {
  return prompts.filter((p) => p.featured).slice(0, limit)
}

/**
 * Full-text search across title, description, tags, and prompt body.
 * Case-insensitive.
 * @param {string} query
 * @returns {Array}
 */
export function searchPrompts(query) {
  const q = query.toLowerCase().trim()
  if (!q) return prompts
  return prompts.filter((p) => {
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.prompt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    )
  })
}
