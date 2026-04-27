import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ViewModeContext = createContext(undefined)

const STORAGE_KEY = 'qseek-view-mode'
const VIEW_MODES = ['beginner', 'advanced', 'presentation']

function ViewModeProvider({ children }) {
  const [viewMode, setViewModeState] = useState(() => {
    if (typeof window === 'undefined') {
      return 'advanced'
    }
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return VIEW_MODES.includes(stored) ? stored : 'advanced'
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, viewMode)
  }, [viewMode])

  const setViewMode = (nextMode) => {
    if (VIEW_MODES.includes(nextMode)) {
      setViewModeState(nextMode)
    }
  }

  const value = useMemo(
    () => ({
      viewMode,
      setViewMode,
    }),
    [viewMode],
  )

  return (
    <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>
  )
}

function useViewMode() {
  const context = useContext(ViewModeContext)
  if (!context) {
    throw new Error('useViewMode must be used within ViewModeProvider.')
  }
  return context
}

export { ViewModeProvider, useViewMode }
