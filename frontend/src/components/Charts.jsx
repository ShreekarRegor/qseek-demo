import { Bar, Line } from 'react-chartjs-2'
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
)

function Charts({ result, inputData, theme, viewMode }) {
  const labels = ['00', '01', '10', '11']
  const ideal = result?.ideal ?? {}
  const noisy = result?.noisy ?? {}

  const tickColor = theme === 'quantum' ? '#67e8f9' : '#94a3b8'
  const gridColor = theme === 'quantum' ? 'rgba(103, 232, 249, 0.16)' : 'rgba(148, 163, 184, 0.2)'
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Ideal probabilities',
        data: labels.map((state) => ideal[state] ?? 0),
        backgroundColor:
          theme === 'quantum'
            ? 'rgba(34, 211, 238, 0.78)'
            : 'rgba(56, 189, 248, 0.65)',
        borderRadius: 8,
      },
      {
        label: 'Noisy probabilities',
        data: labels.map((state) => noisy[state] ?? 0),
        backgroundColor:
          theme === 'quantum'
            ? 'rgba(167, 139, 250, 0.78)'
            : 'rgba(251, 113, 133, 0.65)',
        borderRadius: 8,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 700,
      easing: 'easeOutQuart',
    },
    scales: {
      x: {
        ticks: {
          color: tickColor,
        },
        grid: {
          color: gridColor,
        },
      },
      y: {
        beginAtZero: true,
        max: 1,
        ticks: {
          color: tickColor,
        },
        grid: {
          color: gridColor,
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: tickColor,
        },
      },
    },
  }

  const hasData = Boolean(result?.ideal || result?.noisy)
  const timeLabels = inputData.map((_, index) => `t${index + 1}`)
  const seismicLineData = {
    labels: timeLabels,
    datasets: [
      {
        label: 'Seismic amplitude',
        data: inputData,
        borderColor: 'rgba(34, 211, 238, 0.95)',
        backgroundColor:
          theme === 'quantum'
            ? 'rgba(103, 232, 249, 0.28)'
            : 'rgba(34, 211, 238, 0.2)',
        tension: 0.35,
        fill: true,
        pointRadius: 3,
      },
    ],
  }

  const seismicOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 600,
      easing: 'easeOutQuart',
    },
    scales: {
      x: {
        ticks: {
          color: tickColor,
        },
        grid: {
          color: gridColor,
        },
        title: {
          display: true,
          text: 'Time',
          color: tickColor,
        },
      },
      y: {
        ticks: {
          color: tickColor,
        },
        grid: {
          color: gridColor,
        },
        title: {
          display: true,
          text: 'Seismic amplitude',
          color: tickColor,
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: tickColor,
        },
      },
    },
  }

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div
        className={`rounded-2xl border p-6 ${
          theme === 'light'
            ? 'border-slate-300 bg-white shadow-[0_0_20px_rgba(15,23,42,0.08)]'
            : 'border-cyan-500/25 bg-slate-900/85 shadow-[0_0_28px_rgba(34,211,238,0.14)]'
        } ${
          theme === 'quantum'
            ? 'quantum-glow-border transition-all duration-300 hover:shadow-[0_0_48px_rgba(34,211,238,0.3)]'
            : 'transition-all duration-200 hover:shadow-[0_0_26px_rgba(15,23,42,0.16)]'
        }`}
      >
        <h2 className={`mb-4 ${viewMode === 'presentation' ? 'text-3xl' : 'text-lg'} font-semibold`}>
          Quantum State Distribution
        </h2>
        <div className={`h-80 ${theme === 'quantum' ? 'drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]' : ''}`}>
          {hasData ? (
            <Bar data={chartData} options={chartOptions} />
          ) : (
            <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-700 text-sm text-slate-400">
              Graph placeholder
            </div>
          )}
        </div>
      </div>

      <div
        className={`rounded-2xl border p-6 ${
          theme === 'light'
            ? 'border-slate-300 bg-white shadow-[0_0_20px_rgba(15,23,42,0.08)]'
            : 'border-violet-500/25 bg-slate-900/85 shadow-[0_0_28px_rgba(167,139,250,0.14)]'
        } ${
          theme === 'quantum'
            ? 'quantum-glow-border transition-all duration-300 hover:shadow-[0_0_48px_rgba(167,139,250,0.3)]'
            : 'transition-all duration-200 hover:shadow-[0_0_26px_rgba(15,23,42,0.16)]'
        }`}
      >
        <h2 className={`mb-4 ${viewMode === 'presentation' ? 'text-3xl' : 'text-lg'} font-semibold`}>
          Seismic Amplitude Over Time
        </h2>
        <div className={`h-80 ${theme === 'quantum' ? 'drop-shadow-[0_0_18px_rgba(167,139,250,0.35)]' : ''}`}>
          {inputData.length > 0 ? (
            <Line data={seismicLineData} options={seismicOptions} />
          ) : (
            <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-700 text-sm text-slate-400">
              Waiting for generated or manual input data.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Charts
