import { useEffect, useRef } from 'react'
import { Simulation } from '../simulation/md'

const SIZE = 500 // розмір полотна в пікселях

export default function SimulationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const simRef = useRef(new Simulation(100, 14, 0.5))

  useEffect(() => {
    const ctx = canvasRef.current!.getContext('2d')!
    let id = 0

    const loop = () => {
      const sim = simRef.current
      for (let k = 0; k < 5; k++) sim.step() // 5 кроків на кадр

      const s = SIZE / sim.L // масштаб: умовні одиниці -> пікселі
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

  return (
    <canvas
      ref={canvasRef}
      width={SIZE}
      height={SIZE}
      className="border border-slate-300 rounded-lg bg-white"
    />
  )
}