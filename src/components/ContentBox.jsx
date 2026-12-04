/**
 * Textarea box for the user's main task content.
 * @returns {JSX.Element} The ContentBox component.
 */
function ContentBox() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-800">Your Task</h2>
      <p className="mt-1 text-sm text-slate-500">Task input box goes here.</p>
    </section>
  )
}

export default ContentBox
