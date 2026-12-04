/**
 * Optional context textarea with an ON/OFF toggle.
 * @returns {JSX.Element} The ContextBox component.
 */
function ContextBox() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-800">Context (Optional)</h2>
      <p className="mt-1 text-sm text-slate-500">Optional context toggle goes here.</p>
    </section>
  )
}

export default ContextBox
