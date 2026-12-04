/**
 * Big textarea for the user's main task, with character count and a Clear button.
 * @param {object} props - Component props.
 * @param {string} props.value - Current task text.
 * @param {Function} props.onChange - Called with the new text when typing.
 * @returns {JSX.Element} The ContentBox component.
 */
function ContentBox({ value, onChange }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="content-input" className="text-base font-semibold text-slate-800">
          Your Task
        </label>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500">{value.length} chars</span>
          <button
            type="button"
            onClick={() => onChange('')}
            disabled={!value}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Clear
          </button>
        </div>
      </div>

      <textarea
        id="content-input"
        rows={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your task or question here..."
        className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
    </section>
  )
}

export default ContentBox
