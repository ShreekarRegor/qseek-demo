function ResultsPanel({ mode, result, theme, viewMode, inputData }) {
  const hasResult = Boolean(result)
  const score =
    mode === 'earthquake' ? result?.risk_score : result?.anomaly_score
  const isAdvanced = viewMode === 'advanced'
  const isPresentation = viewMode === 'presentation'
  const isBeginner = viewMode === 'beginner'
  const getEarthquakeStatus = (value) => {
    if (typeof value !== 'number') {
      return '--'
    }
    if (value < 0.2) {
      return 'Stable'
    }
    if (value <= 0.5) {
      return 'Warning'
    }
    return 'High Risk'
  }
  const getDroneStatus = (value) => {
    if (typeof value !== 'number') {
      return '--'
    }
    if (value < 0.2) {
      return 'Normal'
    }
    if (value <= 0.5) {
      return 'Alert'
    }
    return 'Critical'
  }

  return (
    <section
      className={`rounded-2xl border p-6 ${
        theme === 'light'
          ? 'border-slate-300 bg-white shadow-[0_0_20px_rgba(15,23,42,0.08)]'
          : 'border-violet-500/25 bg-slate-900/85 shadow-[0_0_30px_rgba(167,139,250,0.14)]'
      } ${
        theme === 'quantum'
          ? 'quantum-glow-border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(167,139,250,0.28)]'
          : 'transition-all duration-200 hover:shadow-[0_0_26px_rgba(15,23,42,0.16)]'
      }`}
    >
      <h2 className={`${isPresentation ? 'text-3xl' : 'text-lg'} font-semibold`}>
        Results
      </h2>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div>
          <p
            className={`text-sm uppercase tracking-wide ${
              theme === 'light' ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            {mode === 'earthquake'
              ? 'Earthquake Risk Score'
              : 'Signal Anomaly Score'}
          </p>
          <p
            className={`mt-2 ${isPresentation ? 'text-6xl' : 'text-4xl'} font-bold ${
              theme === 'light' ? 'text-cyan-600' : 'text-cyan-300'
            }`}
          >
            {hasResult && typeof score === 'number' ? score.toFixed(4) : '--'}
          </p>
        </div>

        {mode === 'earthquake' || isBeginner ? (
          <div>
            <p
              className={`text-sm uppercase tracking-wide ${
                theme === 'light' ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              Status
            </p>
            <p
              className={`mt-2 ${isPresentation ? 'text-3xl' : 'text-xl'} font-semibold ${
                theme === 'light' ? 'text-slate-900' : 'text-slate-100'
              }`}
            >
              {mode === 'earthquake'
                ? getEarthquakeStatus(score)
                : getDroneStatus(score)}
            </p>
          </div>
        ) : (
          <div>
            <p
              className={`text-sm uppercase tracking-wide ${
                theme === 'light' ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              Estimated Position (x, y)
            </p>
            {result?.estimated_position ? (
              <p
                className={`mt-2 ${isPresentation ? 'text-3xl' : 'text-xl'} font-semibold ${
                  theme === 'light' ? 'text-slate-900' : 'text-slate-100'
                }`}
              >
                ({result.estimated_position.x}, {result.estimated_position.y})
              </p>
            ) : (
              <p className="mt-2 text-sm text-slate-500">--</p>
            )}
          </div>
        )}
      </div>
      {isAdvanced && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-700/40 bg-slate-950/40 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Raw Probabilities
            </p>
            <pre className="max-h-56 overflow-auto text-xs text-slate-300">
              {JSON.stringify(
                { ideal: result?.ideal ?? {}, noisy: result?.noisy ?? {} },
                null,
                2,
              )}
            </pre>
          </div>
          <div className="rounded-lg border border-slate-700/40 bg-slate-950/40 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Full Data
            </p>
            <pre className="max-h-56 overflow-auto text-xs text-slate-300">
              {JSON.stringify({ mode, inputData, result: result ?? {} }, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </section>
  )
}

export default ResultsPanel
