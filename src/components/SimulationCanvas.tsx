import { useEffect, useRef, useState } from 'react'
import { Simulation } from '../simulation/md'
import type { SimConfig } from '../data/topics'

const SIZE = 500
const N = 100
const K_PER_UNIT = 120 // 1 умовна одиниця температури = 120 К
const COLOR_A = '#2563EB'
const COLOR_B = '#DC2626'

interface Props {
  config: SimConfig
}

export default function SimulationCanvas({ config }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const simRef = useRef(
    new Simulation(N, config.volume, config.temperature, config.mode),
  )
  const runningRef = useRef(!config.startPaused)

  const [running, setRunning] = useState(!config.startPaused)
  const [temperature, setTemperature] = useState(config.temperature)
  const [volume, setVolume] = useState(config.volume)
  const [epsilon, setEpsilon] = useState(config.epsilon)
  const [stats, setStats] = useState({ temperature: 0, pressure: 0, energy: 0 })
  const [mixing, setMixing] = useState(0)

  useEffect(() => {
    simRef.current.targetT = temperature
  }, [temperature])

  useEffect(() => {
    simRef.current.setVolume(volume)
  }, [volume])

  useEffect(() => {
    simRef.current.epsilon = epsilon
  }, [epsilon])

  useEffect(() => {
    const ctx = canvasRef.current!.getContext('2d')!
    let id = 0
    let frame = 0
    const loop = () => {
      const sim = simRef.current
      if (runningRef.current) {
        for (let k = 0; k < 5; k++) sim.step()
      }
      const s = SIZE / sim.L
      ctx.clearRect(0, 0, SIZE, SIZE)
      for (let i = 0; i < sim.n; i++) {
        ctx.fillStyle = sim.type[i] === 0 ? COLOR_A : COLOR_B
        ctx.beginPath()
        ctx.arc(sim.x[i] * s, sim.y[i] * s, 0.3 * s, 0, Math.PI * 2)
        ctx.fill()
      }
      frame++
      if (frame % 10 === 0) {
        setStats(sim.stats())
        setMixing(sim.mixing())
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
    const sim = new Simulation(N, volume, temperature, config.mode)
    sim.epsilon = epsilon
    simRef.current = sim
    if (config.startPaused) {
      runningRef.current = false
      setRunning(false)
    }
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

        {config.show.temperature && (
          <label className="block">
            <span className="text-sm">
              Температура: {Math.round(temperature * K_PER_UNIT)} К
            </span>
            <input
              type="range" min="0.1" max="2" step="0.05" value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full"
            />
          </label>
        )}

        {config.show.volume && (
          <label className="block">
            <span className="text-sm">Об'єм (розмір комірки): {volume}</span>
            <input
              type="range" min="11" max="20" step="1" value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full"
            />
          </label>
        )}

        {config.show.epsilon && (
          <label className="block">
            <span className="text-sm">Сила взаємодії: {epsilon.toFixed(1)}</span>
            <input
              type="range" min="0.2" max="2" step="0.1" value={epsilon}
              onChange={(e) => setEpsilon(Number(e.target.value))}
              className="w-full"
            />
          </label>
        )}

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-slate-300 bg-white p-2">
            T<br /><b>{Math.round(stats.temperature * K_PER_UNIT)} К</b>
          </div>
          <div className="rounded-lg border border-slate-300 bg-white p-2">
            P<br /><b>{stats.pressure.toFixed(2)}</b>
          </div>
          <div className="rounded-lg border border-slate-300 bg-white p-2">
            E<br /><b>{stats.energy.toFixed(2)}</b>
          </div>
        </div>

        {config.mode === 'diffusion' && (
          <div className="rounded-lg border border-slate-300 bg-white p-3">
            <div className="flex items-center gap-4 text-sm mb-2">
              <span className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-full" style={{ background: COLOR_A }} />
                Речовина А
              </span>
              <span className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-full" style={{ background: COLOR_B }} />
                Речовина Б
              </span>
            </div>
            <div className="text-sm">Змішування: <b>{Math.round(mixing)} %</b></div>
          </div>
        )}
      </div>
    </div>
  )
}