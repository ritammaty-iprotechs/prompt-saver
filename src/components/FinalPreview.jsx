/**
 * Shows the live combined final prompt in a read-only box.
 * @returns {JSX.Element} The FinalPreview component.
 */
function FinalPreview() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-800">Final Prompt Preview</h2>
      <p className="mt-1 text-sm text-slate-500">Live preview goes here.</p>
    </section>
  )
}

export default FinalPreview
