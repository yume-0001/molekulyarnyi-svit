import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

interface Props {
  title: string
  data: number[]
  color: string
}

export default function MiniChart({ title, data, color }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)

  // Створюємо графік один раз
  useEffect(() => {
    chartRef.current = new Chart(canvasRef.current!, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          {
            label: title,
            data: [],
            borderColor: color,
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.3,
          },
        ],
      },
      options: {
        animation: false,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: { display: true, text: title },
        },
        scales: { x: { display: false } },
      },
    })
    return () => chartRef.current?.destroy()
  }, [])

  // Оновлюємо дані, коли вони змінилися
  useEffect(() => {
    const chart = chartRef.current
    if (!chart) return
    chart.data.labels = data.map((_, i) => i)
    chart.data.datasets[0].data = data
    chart.update('none')
  }, [data])

  return (
    <div style={{ height: '160px', position: 'relative' }}>
      <canvas ref={canvasRef} />
    </div>
  )
}