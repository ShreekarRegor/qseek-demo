import { useTheme } from '../context/ThemeContext'

const OPTIONS = [
  { id: 'dark', label: '🌙 Dark' },
  { id: 'light', label: '☀️ Light' },
  { id: 'quantum', label: '⚡ Quantum' },
]

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const containerClass =
    theme === 'light'
      ? 'border-slate-300 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.12)]'
      : 'border-cyan-500/30 bg-slate-900/90 shadow-[0_0_25px_rgba(34,211,238,0.25)]'

  const activeClass =
    theme === 'light'
      ? 'bg-slate-900 text-white border-slate-900'
      : 'bg-cyan-400/20 text-cyan-100 border-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.55)]'

  const inactiveClass =
    theme === 'light'
      ? 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
      : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-violet-500 hover:text-violet-200'

  return (
    <div className={`rounded-full border p-1.5 backdrop-blur ${containerClass}`}>
      <div className="flex items-center gap-1">
        {OPTIONS.map((option) => {
          const isActive = option.id === theme
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setTheme(option.id)}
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

export default ThemeSwitcher
