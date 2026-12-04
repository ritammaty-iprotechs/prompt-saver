import CopyButton from './CopyButton'

/**
 * Displays a single saved prompt card with Copy, Load, and Delete buttons.
 * @param {object} props - Component props.
 * @param {object} props.item - Saved prompt object.
 * @param {Function} props.onLoad - Called with item to load it into the editor.
 * @param {Function} props.onDelete - Called with item.id to delete it.
 * @param {Function} props.onCopied - Called when the prompt is copied.
 * @returns {JSX.Element} The SavedItem component.
 */
function SavedItem({ item, onLoad, onDelete, onCopied }) {
  return (
    <li className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
            {item.title}
          </h3>
          {item.defaultName && (
            <span className="mt-1 inline-block rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
              {item.defaultName}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <CopyButton
            text={item.finalPrompt}
            onCopied={onCopied}
            label="Copy"
            className="px-2.5 py-1 text-xs"
          />
          <button
            type="button"
            onClick={() => onLoad(item)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Load
          </button>
          <button
            type="button"
            onClick={() => onDelete(item.id)}
            className="rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:border-red-900/60 dark:bg-slate-800 dark:text-red-400 dark:hover:bg-red-950/50"
          >
            Delete
          </button>
        </div>
      </div>

      {item.content && (
        <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
          {item.content}
        </p>
      )}
    </li>
  )
}

export default SavedItem
