import { useEffect, useRef, useState } from 'react'
import { Simulation } from '../simulation/md'

const SIZE = 500
const N = 100

export default function SimulationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const simRef = useRef(new Simulation(N, 14, 0.5))
  const runningRef = useRef(true)

  const [running, setRunning] = useState(true)
  const [temperature, setTemperature] = useState(0.5)

  // Передаємо нову температуру в симуляцію
  useEffect(() => {
    simRef.current.targetT = temperature
  }, [temperature])

  useEffect(() => {
    const ctx = canvasRef.current!.getContext('2d')!
    let id = 0
    const loop = () => {
      const sim = simRef.current
      if (runningRef.current) {
        for (let k = 0; k < 5; k++) sim.step()
      }
      const s = SIZE / sim.L
      ctx.clearRect(0, 0, SIZE, SIZE)
      ctx.fillStyle = '#2563EB'
      for (let i = 0; i < sim.n; i++) {
        ctx.beginPath()
        ctx.arc(sim.x[i] * s, sim.y[i] * s, 0.3 * s, 0, Math.PI * 2)
        ctx.fill()
      }
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [])

  const togglePause = () => {
    runningRef.current = !runningRef.current
    setRunning(runningRef.current)
  }

  const reset = () => {
    const L = simRef.current.L
    simRef.current = new Simulation(N, L, temperature)
  }

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        className="border border-slate-300 rounded-lg bg-white"
      />
      <div className="flex-1 space-y-4">
        <div className="flex gap-2">
          <button
            onClick={togglePause}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
          >
            {running ? '⏸ Пауза' : '▶ Пуск'}
          </button>
          <button
            onClick={reset}
            className="px-4 py-2 rounded-lg border border-slate-400"
          >
            ⟲ Скинути
          </button>
        </div>

        <label className="block">
          <span className="text-sm">Температура: {Math.round(temperature * 120)} К</span>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.05"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            className="w-full"
          />
        </label>
      </div>
    </div>
  )
}