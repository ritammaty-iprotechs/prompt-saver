import CopyButton from './CopyButton'

/**
 * Shows the live combined final prompt in a read-only box with Copy and Save buttons.
 * @param {object} props - Component props.
 * @param {string} props.finalPrompt - The combined final prompt text.
 * @param {Function} props.onCopied - Called when the final prompt is copied.
 * @param {Function} props.onSave - Called when the user clicks Save prompt.
 * @returns {JSX.Element} The FinalPreview component.
 */
function FinalPreview({ finalPrompt, onCopied, onSave }) {
  const isEmpty = !finalPrompt || !finalPrompt.trim()

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="final-preview"
          className="text-base font-semibold text-slate-800 dark:text-slate-100"
        >
          Final Prompt Preview
        </label>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {finalPrompt.length} chars
          </span>
          <button
            type="button"
            onClick={onSave}
            disabled={isEmpty}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Save prompt
          </button>
          <CopyButton text={finalPrompt} onCopied={onCopied} label="Copy prompt" />
        </div>
      </div>

      <textarea
        id="final-preview"
        readOnly
        rows={10}
        value={finalPrompt}
        placeholder="Your combined prompt will appear here as you type..."
        className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs leading-relaxed text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:focus:ring-indigo-500/40"
      />

      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        Shortcut: press <kbd className="rounded border border-slate-300 px-1 py-0.5 text-[11px] dark:border-slate-700">Ctrl</kbd> +{' '}
        <kbd className="rounded border border-slate-300 px-1 py-0.5 text-[11px] dark:border-slate-700">Enter</kbd> (or{' '}
        <kbd className="rounded border border-slate-300 px-1 py-0.5 text-[11px] dark:border-slate-700">Cmd</kbd> +{' '}
        <kbd className="rounded border border-slate-300 px-1 py-0.5 text-[11px] dark:border-slate-700">Enter</kbd>) to copy.
      </p>
    </section>
  )
}

export default FinalPreview
