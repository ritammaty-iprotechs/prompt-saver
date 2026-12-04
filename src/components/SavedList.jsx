import { useState } from 'react'
import SavedItem from './SavedItem'

/**
 * Shows a search box and the list of saved prompts (newest first).
 * @param {object} props - Component props.
 * @param {Array} props.items - Array of saved prompt objects.
 * @param {Function} props.onLoad - Called when user clicks Load on an item.
 * @param {Function} props.onDelete - Called when user clicks Delete on an item.
 * @param {Function} props.onCopied - Called when user copies a saved prompt.
 * @returns {JSX.Element} The SavedList component.
 */
function SavedList({ items, onLoad, onDelete, onCopied }) {
  const [query, setQuery] = useState('')

  const cleanQuery = query.trim().toLowerCase()
  const filteredItems = cleanQuery
    ? items.filter((item) => {
        const titleMatch = (item.title || '').toLowerCase().includes(cleanQuery)
        const contentMatch = (item.content || '').toLowerCase().includes(cleanQuery)
        return titleMatch || contentMatch
      })
    : items

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          Saved Prompts
        </h2>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {filteredItems.length} of {items.length} saved
        </span>
      </div>

      {items.length > 0 && (
        <div className="mt-3">
          <label htmlFor="saved-search" className="sr-only">
            Search saved prompts
          </label>
          <input
            id="saved-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saved prompts by title or task..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-500/40"
          />
        </div>
      )}

      {items.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
          No saved prompts yet. Click &ldquo;Save prompt&rdquo; above to keep one here.
        </p>
      ) : filteredItems.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
          No prompts match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {filteredItems.map((item) => (
            <SavedItem
              key={item.id}
              item={item}
              onLoad={onLoad}
              onDelete={onDelete}
              onCopied={onCopied}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default SavedList
