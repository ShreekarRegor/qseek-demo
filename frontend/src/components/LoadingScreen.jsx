import { useEffect, useState } from 'react'

function LoadingScreen({ visible, theme }) {
  const [progress, setProgress] = useState(8)
  const [dotCount, setDotCount] = useState(1)

  useEffect(() => {
    if (!visible) {
      setProgress(8)
      setDotCount(1)
      return undefined
    }

    const progressInterval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 92) {
          return 92
        }
        const increment = Math.random() * 9 + 2
        return Math.min(92, current + increment)
      })
    }, 260)

    const dotsInterval = window.setInterval(() => {
      setDotCount((current) => (current % 3) + 1)
    }, 380)

    return () => {
      window.clearInterval(progressInterval)
      window.clearInterval(dotsInterval)
    }
  }, [visible])

  if (!visible) {
    return null
  }

  const overlayClass =
    theme === 'light'
      ? 'bg-slate-200/70'
      : 'bg-slate-950/60'
  const panelClass =
    theme === 'light'
      ? 'border-slate-300 bg-white/80 text-slate-900'
      : 'border-cyan-400/30 bg-slate-900/55 text-cyan-100'
  const subtitleClass =
    theme === 'light' ? 'text-slate-600' : 'text-violet-200'
  const progressTrackClass =
    theme === 'light' ? 'bg-slate-300' : 'bg-slate-800/80'

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-md ${overlayClass}`}>
      <div
        className={`w-[min(92vw,620px)] rounded-3xl border px-8 py-10 shadow-[0_0_60px_rgba(34,211,238,0.22)] ${panelClass}`}
      >
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-6 h-20 w-20">
            <div className="absolute inset-0 rounded-full border-4 border-cyan-400/30" />
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-cyan-300 border-r-violet-400" />
            <div className="absolute inset-5 animate-pulse rounded-full bg-cyan-300/30 shadow-[0_0_22px_rgba(34,211,238,0.65)]" />
          </div>

          <h2 className="text-3xl font-semibold md:text-4xl">QSeek Initializing...</h2>
          <p className={`mt-2 text-sm md:text-base ${subtitleClass}`}>
            Quantum Signal Processing Engine
          </p>

          <p className="mt-5 text-lg font-medium">
            Processing{'.'.repeat(dotCount)}
          </p>

          <div className={`mt-6 h-3 w-full overflow-hidden rounded-full ${progressTrackClass}`}>
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 shadow-[0_0_20px_rgba(34,211,238,0.65)] transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
