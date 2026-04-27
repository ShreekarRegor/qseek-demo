import { useState } from 'react'
import axios from 'axios'

function InputPanel({
  mode,
  inputData,
  onChangeInputData,
  onResult,
  onLoadingChange,
  theme,
  viewMode,
}) {
  const callAnalyzeAPI = async (currentMode, data) => {
    const response = await axios.post('http://localhost:8000/analyze', {
      mode: currentMode,
      data,
    })
    onResult(response.data)
  }

  const [rawValue, setRawValue] = useState(inputData.join(', '))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generateRandomInRange = (min, max) => Number((Math.random() * (max - min) + min).toFixed(3))

  const applyGeneratedData = (values) => {
    onChangeInputData(values)
    setRawValue(values.join(', '))
  }

  const generateNormalData = () => {
    const length = Math.floor(Math.random() * 6) + 5
    const start = generateRandomInRange(0.2, 1.2)
    const values = [start]
    for (let index = 1; index < length; index += 1) {
      const step = generateRandomInRange(-0.12, 0.12)
      const next = Math.max(0.1, Math.min(1.5, values[index - 1] + step))
      values.push(Number(next.toFixed(3)))
    }
    applyGeneratedData(values)
  }

  const generateTremorData = () => {
    const length = Math.floor(Math.random() * 6) + 5
    const values = Array.from({ length }, () => generateRandomInRange(0.1, 1.0))
    const spikeCount = Math.max(2, Math.floor(Math.random() * Math.max(2, length / 2)))
    for (let count = 0; count < spikeCount; count += 1) {
      const index = Math.floor(Math.random() * length)
      values[index] = generateRandomInRange(2.5, 6.0)
    }
    applyGeneratedData(values)
  }

  const generateRssiData = () => {
    const accessPoints = Math.floor(Math.random() * 3) + 3
    const values = Array.from({ length: accessPoints }, () =>
      Number((Math.random() * 60 - 90).toFixed(2)),
    )
    applyGeneratedData(values)
  }

  const generateRescueScenario = () => {
    const accessPoints = Math.floor(Math.random() * 3) + 3
    const values = Array.from({ length: accessPoints }, (_, index) => {
      const base = Math.random() * 25 - 80
      if (index === 0 || Math.random() < 0.3) {
        return Number((base + Math.random() * 20).toFixed(2))
      }
      return Number(base.toFixed(2))
    })
    applyGeneratedData(values)
  }

  const updateData = (value) => {
    setRawValue(value)
    const parsed = value
      .split(',')
      .map((item) => Number(item.trim()))
      .filter((item) => !Number.isNaN(item))
    onChangeInputData(parsed)
  }

  const runQuantumAnalysis = async () => {
    if (!inputData.length) {
      setError('Please provide at least one numeric value.')
      return
    }

    setLoading(true)
    onLoadingChange?.(true)
    setError('')

    try {
      await callAnalyzeAPI(mode, inputData)
    } catch {
      setError('Unable to reach backend. Start FastAPI server at http://localhost:8000.')
    } finally {
      setLoading(false)
      onLoadingChange?.(false)
    }
  }

  return (
    <div
      className={`rounded-2xl border p-6 ${
        theme === 'light'
          ? 'border-slate-300 bg-white shadow-[0_0_20px_rgba(15,23,42,0.08)]'
          : 'border-cyan-500/25 bg-slate-900/85 shadow-[0_0_28px_rgba(34,211,238,0.14)]'
      } ${
        theme === 'quantum'
          ? 'quantum-glow-border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(34,211,238,0.26)]'
          : 'transition-all duration-200 hover:shadow-[0_0_26px_rgba(15,23,42,0.16)]'
      }`}
    >
      {viewMode !== 'presentation' && (
        <div className="mb-4 flex flex-wrap gap-3">
          {mode === 'earthquake' ? (
            <>
              <button
                type="button"
                onClick={generateNormalData}
                className="rounded-lg border border-cyan-600 bg-slate-950 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-950/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)]"
              >
                Generate Normal Data
              </button>
              <button
                type="button"
                onClick={generateTremorData}
                className="rounded-lg border border-violet-600 bg-slate-950 px-4 py-2 text-sm font-medium text-violet-200 transition hover:bg-violet-950/45 hover:shadow-[0_0_15px_rgba(167,139,250,0.35)]"
              >
                Generate Tremor Data
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={generateRssiData}
                className="rounded-lg border border-cyan-600 bg-slate-950 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-950/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)]"
              >
                Generate RSSI Data
              </button>
              <button
                type="button"
                onClick={generateRescueScenario}
                className="rounded-lg border border-violet-600 bg-slate-950 px-4 py-2 text-sm font-medium text-violet-200 transition hover:bg-violet-950/45 hover:shadow-[0_0_15px_rgba(167,139,250,0.35)]"
              >
                Generate Rescue Scenario
              </button>
            </>
          )}
        </div>
      )}

      <label
        className={`mb-2 block text-sm font-medium ${
          theme === 'light' ? 'text-slate-700' : 'text-slate-200'
        }`}
      >
        Input Data (comma-separated)
      </label>
      <input
        value={rawValue}
        onChange={(event) => updateData(event.target.value)}
        className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:border-cyan-400 focus:shadow-[0_0_12px_rgba(34,211,238,0.3)] ${
          theme === 'light'
            ? 'border-slate-300 bg-slate-50 text-slate-900'
            : 'border-slate-700 bg-slate-950 text-slate-100'
        }`}
        placeholder="-70, -68, -71, -66"
      />
      <button
        type="button"
        onClick={runQuantumAnalysis}
        disabled={loading}
        className={`mt-4 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 font-medium text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.35)] transition hover:from-cyan-300 hover:to-violet-400 disabled:cursor-not-allowed disabled:from-cyan-800 disabled:to-violet-900 ${
          viewMode === 'presentation' ? 'text-xl' : ''
        }`}
      >
        {loading ? 'Running...' : 'Run Quantum Analysis'}
      </button>
      {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
    </div>
  )
}

export default InputPanel
