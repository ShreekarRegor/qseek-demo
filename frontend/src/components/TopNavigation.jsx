const NAV_ITEMS = [
  { id: 'earthquake', label: 'Earthquake Mode' },
  { id: 'drone', label: 'Drone Rescue Mode' },
]

function TopNavigation({ mode, onChangeMode, theme }) {
  const navClass =
    theme === 'light'
      ? 'border-slate-300 bg-white/95 shadow-[0_0_18px_rgba(15,23,42,0.08)]'
      : 'border-violet-500/35 bg-slate-900/75 shadow-[0_0_32px_rgba(167,139,250,0.22)]'
  return (
    <nav className={`rounded-2xl border p-3 backdrop-blur ${navClass}`}>
      <div className="flex flex-wrap gap-3">
        {NAV_ITEMS.map((item) => {
          const isActive = mode === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeMode(item.id)}
              className={`rounded-xl border px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition-all duration-200 ${
                theme === 'light'
                  ? isActive
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                  : isActive
                    ? 'border-cyan-300 bg-cyan-400/20 text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.65)]'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-violet-500 hover:text-violet-200'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default TopNavigation
