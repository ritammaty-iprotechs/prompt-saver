/**
 * Shows the dropdown to pick a default prompt and its text.
 * @returns {JSX.Element} The DefaultPromptManager component.
 */
function DefaultPromptManager() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-800">Default Rules</h2>
      <p className="mt-1 text-sm text-slate-500">Default prompt selector goes here.</p>
    </section>
  )
}

export default DefaultPromptManager
