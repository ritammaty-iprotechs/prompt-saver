import SavedItem from './SavedItem'

/**
 * Shows the list of saved prompts (newest first) or an empty state message.
 * @param {object} props - Component props.
 * @param {Array} props.items - Array of saved prompt objects.
 * @param {Function} props.onLoad - Called when user clicks Load on an item.
 * @param {Function} props.onDelete - Called when user clicks Delete on an item.
 * @param {Function} props.onCopied - Called when user copies a saved prompt.
 * @returns {JSX.Element} The SavedList component.
 */
function SavedList({ items, onLoad, onDelete, onCopied }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-800">Saved Prompts</h2>
        <span className="text-xs text-slate-500">{items.length} saved</span>
      </div>

      {items.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500">
          No saved prompts yet. Click &ldquo;Save prompt&rdquo; above to keep one here.
        </p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {items.map((item) => (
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
