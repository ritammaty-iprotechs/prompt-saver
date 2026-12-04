/**
 * Shows the live combined final prompt in a read-only box.
 * @param {object} props - Component props.
 * @param {string} props.finalPrompt - The combined final prompt text.
 * @returns {JSX.Element} The FinalPreview component.
 */
function FinalPreview({ finalPrompt }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="final-preview" className="text-base font-semibold text-slate-800">
          Final Prompt Preview
        </label>
        <span className="text-xs text-slate-500">{finalPrompt.length} chars</span>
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
