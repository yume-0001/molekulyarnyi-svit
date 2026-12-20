import { Link, useParams } from 'react-router-dom'
import { topics } from '../data/topics'
import { tests } from '../data/tests'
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

  const hasTest = Boolean(tests[topic.id])

  return (
    <div>
      <Link to="/" className="text-blue-600 text-sm">← Теми</Link>
      <h1 className="text-3xl font-bold my-4">{topic.title}</h1>

      <div className="rounded-lg border border-slate-300 bg-white p-4 mb-6">
        <h2 className="font-semibold mb-2">Теорія</h2>
        <p className="text-slate-700">{topic.theory}</p>
      </div>

      {topic.sim && (
        <>
          <h2 className="font-semibold mb-2">Симуляція</h2>
          {topic.observe.length > 0 && (
            <div className="rounded-lg border border-blue-300 bg-blue-50 p-4 mb-4">
              <h3 className="font-semibold mb-1">Що спостерігати</h3>
              <ul className="list-disc pl-5 text-slate-700 text-sm space-y-1">
                {topic.observe.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          )}
          <SimulationCanvas key={topic.id} config={topic.sim} />
        </>
      )}

      <div className="flex flex-wrap gap-3 mt-8">
        {topic.moleculesLink && (
          <Link
            to="/molecules"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
          >
            Перейти до 3D-перегляду молекул
          </Link>
        )}
        {hasTest && (
          <Link
            to={`/topic/${topic.id}/test`}
            className="px-4 py-2 rounded-lg border border-blue-600 text-blue-600"
          >
            Пройти тест
          </Link>
        )}
      </div>
    </div>
  )
}