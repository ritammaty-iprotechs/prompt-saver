import DefaultPromptManager from './components/DefaultPromptManager'
import ContextBox from './components/ContextBox'
import ContentBox from './components/ContentBox'
import FinalPreview from './components/FinalPreview'
import SavedList from './components/SavedList'

/**
 * Main application component for Prompt Saver.
 * Renders the header and a responsive two-column layout.
 * @returns {JSX.Element} The rendered App component.
 */
function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Prompt Saver</h1>
            <p className="text-sm text-slate-500">
              Combine your daily rules with your new task in one click.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <DefaultPromptManager />
          <ContextBox />
          <ContentBox />
        </div>

        <div className="flex flex-col gap-6">
          <FinalPreview />
          <SavedList />
        </div>
      </main>
    </div>
  )
}

export default App
