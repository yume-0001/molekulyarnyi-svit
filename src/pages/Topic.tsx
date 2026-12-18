import { Link, useParams } from 'react-router-dom'
import { topics } from '../data/topics'
import SimulationCanvas from '../components/SimulationCanvas'

export default function Topic() {
  const { id } = useParams()
  const topic = topics.find((t) => t.id === id)

  if (!topic) {
    return (
      <p>
        Тему не знайдено.{' '}
        <Link to="/" className="text-blue-600">До списку тем</Link>
      </p>
    )
  }

  return (
    <div>
      <Link to="/" className="text-blue-600 text-sm">← Теми</Link>
      <h1 className="text-3xl font-bold my-4">{topic.title}</h1>
      <div className="rounded-lg border border-slate-300 bg-white p-4 mb-6">
        <h2 className="font-semibold mb-2">Теорія</h2>
        <p className="text-slate-700">{topic.theory}</p>
      </div>
      <h2 className="font-semibold mb-2">Симуляція</h2>
      <SimulationCanvas />
    </div>
  )
}