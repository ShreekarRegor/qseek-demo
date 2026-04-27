import { useEffect, useState } from 'react'
import TopNavigation from './components/TopNavigation'
import InputPanel from './components/InputPanel'
import ResultsPanel from './components/ResultsPanel'
import Charts from './components/Charts'
import ThemeSwitcher from './components/ThemeSwitcher'
import ViewModeSwitcher from './components/ViewModeSwitcher'
import LoadingScreen from './components/LoadingScreen'
import SplashScreen from './components/SplashScreen'
import { useTheme } from './context/ThemeContext'
import { useViewMode } from './context/ViewModeContext'

function App() {
  const { theme } = useTheme()
  const { viewMode } = useViewMode()
  const [mode, setMode] = useState('earthquake')
  const [inputData, setInputData] = useState([-70, -68, -71, -66, -74])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showSplash, setShowSplash] = useState(true)
  const subtitle =
    mode === 'earthquake'
      ? 'Quantum Seismic Monitoring'
      : 'Quantum-Assisted Rescue Detection'
  const rootThemeClass =
    theme === 'light'
      ? 'bg-[#f8fafc] text-black'
      : theme === 'quantum'
        ? 'quantum-animated-bg text-cyan-200 shadow-[inset_0_0_140px_rgba(34,211,238,0.08)]'
        : 'bg-[#0f172a] text-white'
  const headerThemeClass =
    theme === 'light'
      ? 'border-slate-300 bg-white/95 shadow-[0_0_24px_rgba(15,23,42,0.12)]'
      : theme === 'quantum'
        ? 'border-cyan-400/40 bg-slate-900/80 shadow-[0_0_55px_rgba(34,211,238,0.2)]'
        : 'border-cyan-500/30 bg-slate-900/85 shadow-[0_0_45px_rgba(34,211,238,0.14)]'
  const titleThemeClass =
    theme === 'light' ? 'text-slate-900' : 'text-cyan-200'
  const subtitleThemeClass =
    theme === 'light' ? 'text-slate-700' : 'text-violet-300'
  const isBeginner = viewMode === 'beginner'
  const isAdvanced = viewMode === 'advanced'
  const isPresentation = viewMode === 'presentation'
  const shellClass = isPresentation ? 'max-w-none px-8 py-6 md:px-12' : 'max-w-6xl px-4 py-8 md:px-8'
  const presentationPulse =
    isPresentation && theme !== 'light'
      ? 'animate-[pulse_3s_ease-in-out_infinite]'
      : ''
  const quantumPanelHover =
    theme === 'quantum'
      ? 'quantum-glow-border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_42px_rgba(34,211,238,0.28)]'
      : ''

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSplash(false)
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <main className={`min-h-screen transition-colors duration-300 ${rootThemeClass}`}>
      {showSplash && <SplashScreen />}
      {loading && <LoadingScreen visible={loading} theme={theme} />}
      <div className="fixed right-4 top-4 z-50 flex gap-2 md:right-6 md:top-6">
        <ViewModeSwitcher />
        <ThemeSwitcher />
      </div>
      <div className={`mx-auto flex w-full flex-col gap-6 ${shellClass}`}>
        {!isPresentation && (
          <TopNavigation mode={mode} onChangeMode={setMode} theme={theme} />
        )}

        <header
          className={`rounded-2xl border p-6 ${headerThemeClass} ${presentationPulse} ${quantumPanelHover}`}
        >
          <h1
            className={`${isPresentation ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'} font-semibold ${titleThemeClass}`}
          >
            QSeek - Quantum Signal Intelligence Platform
          </h1>
          <p className={`${isPresentation ? 'mt-4 text-2xl' : 'text-base'} ${subtitleThemeClass}`}>
            {subtitle}
          </p>
        </header>

        <InputPanel
          mode={mode}
          inputData={inputData}
          onChangeInputData={setInputData}
          onResult={setResult}
          onLoadingChange={setLoading}
          theme={theme}
          viewMode={viewMode}
        />

        <ResultsPanel
          mode={mode}
          result={result}
          theme={theme}
          viewMode={viewMode}
          inputData={inputData}
        />
        {isAdvanced && (
          <Charts result={result} inputData={inputData} theme={theme} viewMode={viewMode} />
        )}
      </div>
    </main>
  )
}

export default App
