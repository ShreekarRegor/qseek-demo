import { useTheme } from '../context/ThemeContext'
import { useViewMode } from '../context/ViewModeContext'

const OPTIONS = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'presentation', label: 'Presentation' },
]

function ViewModeSwitcher() {
  const { theme } = useTheme()
  const { viewMode, setViewMode } = useViewMode()

  const containerClass =
    theme === 'light'
      ? 'border-slate-300 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.12)]'
      : 'border-violet-500/35 bg-slate-900/90 shadow-[0_0_25px_rgba(167,139,250,0.25)]'

  const activeClass =
    theme === 'light'
      ? 'bg-slate-900 text-white border-slate-900'
      : 'bg-violet-500/20 text-violet-100 border-violet-300 shadow-[0_0_14px_rgba(167,139,250,0.5)]'

  const inactiveClass =
    theme === 'light'
      ? 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
      : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-cyan-500 hover:text-cyan-200'

  return (
    <div className={`rounded-full border p-1.5 backdrop-blur ${containerClass}`}>
      <div className="flex items-center gap-1">
        {OPTIONS.map((option) => {
          const isActive = option.id === viewMode
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setViewMode(option.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${isActive ? activeClass : inactiveClass}`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ViewModeSwitcher
