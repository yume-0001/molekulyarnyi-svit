import { Link } from 'react-router-dom'
import { topics } from '../data/topics'

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Навчальні теми</h1>
      <p className="text-slate-600 mb-6">
        Оберіть тему, щоб прочитати теорію та запустити симуляцію.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {topics.map((t) => (
          <Link
            key={t.id}
            to={`/topic/${t.id}`}
            className="block rounded-lg border border-slate-300 bg-white p-4 hover:border-blue-600"
          >
            <h2 className="text-lg font-semibold">{t.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{t.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}