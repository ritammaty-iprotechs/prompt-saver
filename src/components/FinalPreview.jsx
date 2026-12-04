import CopyButton from './CopyButton'

/**
 * Shows the live combined final prompt in a read-only box with a Copy button.
 * @param {object} props - Component props.
 * @param {string} props.finalPrompt - The combined final prompt text.
 * @param {Function} props.onCopied - Called when the final prompt is copied.
 * @returns {JSX.Element} The FinalPreview component.
 */
function FinalPreview({ finalPrompt, onCopied }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="final-preview" className="text-base font-semibold text-slate-800">
          Final Prompt Preview
        </label>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500">{finalPrompt.length} chars</span>
          <CopyButton text={finalPrompt} onCopied={onCopied} label="Copy prompt" />
        </div>
      </div>

      <textarea
        id="final-preview"
        readOnly
        rows={10}
        value={finalPrompt}
        placeholder="Your combined prompt will appear here as you type..."
        className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs leading-relaxed text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
    </section>
  )
}

export default FinalPreview
