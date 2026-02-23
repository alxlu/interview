import { useEffect, useState } from 'react'
import './App.css'

type LightColor = 'green' | 'yellow' | 'red'

const CYCLE: Array<{ color: LightColor; durationMs: number; label: string }> = [
  { color: 'green', durationMs: 5000, label: 'Green' },
  { color: 'yellow', durationMs: 1000, label: 'Yellow' },
  { color: 'red', durationMs: 2000, label: 'Red' },
]

function Light({
  color,
  isActive,
}: {
  color: LightColor
  isActive: boolean
}) {
  return (
    <div
      className={`light ${color} ${isActive ? 'on' : 'off'}`}
      aria-label={`${color} light ${isActive ? 'on' : 'off'}`}
    />
  )
}

function App() {
  const [activeLight, setActiveLight] = useState<LightColor>('green')

  useEffect(() => {
    const currentIndex = CYCLE.findIndex((step) => step.color === activeLight)
    const safeIndex = currentIndex >= 0 ? currentIndex : 0
    const timeout = window.setTimeout(() => {
      const nextIndex = (safeIndex + 1) % CYCLE.length
      setActiveLight(CYCLE[nextIndex].color)
    }, CYCLE[safeIndex].durationMs)

    return () => window.clearTimeout(timeout)
  }, [activeLight])

  const activeStep = CYCLE.find((step) => step.color === activeLight) ?? CYCLE[0]

  return (
    <main className="app">
      <h1>Stoplight</h1>
      <p className="subtitle">Sequence: Green 5s, Yellow 1s, Red 2s</p>

      <div className="frame">
        <section className="traffic-light" aria-label="Traffic light simulation">
          <Light color="red" isActive={activeLight === 'red'} />
          <Light color="yellow" isActive={activeLight === 'yellow'} />
          <Light color="green" isActive={activeLight === 'green'} />
        </section>
        <div className="pole" />
      </div>

      <p className="status" aria-live="polite">
        Active: <strong>{activeStep.label}</strong> ({activeStep.durationMs / 1000}s)
      </p>
    </main>
  )
}

export default App
