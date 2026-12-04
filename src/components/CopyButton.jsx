/**
 * Button that copies text to the clipboard.
 * @returns {JSX.Element} The CopyButton component.
 */
function CopyButton() {
  return (
    <button
      type="button"
      className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
    >
      Copy
    </button>
  )
}

export default CopyButton
