import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { topics } from '../data/topics'
import { tests } from '../data/tests'

export default function Test() {
  const { id } = useParams()
  const topic = topics.find((t) => t.id === id)
  const questions = id ? tests[id] : undefined

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [finished, setFinished] = useState(false)

  if (!topic || !questions) {
    return (
      <p>
        Тест не знайдено.{' '}
        <Link to="/" className="text-blue-600">До списку тем</Link>
      </p>
    )
  }

  const next = () => {
    const updated = [...answers, selected]
    setAnswers(updated)
    setSelected(null)
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setCurrent(0)
    setSelected(null)
    setAnswers([])
    setFinished(false)
  }

  // ----- Екран результату -----
  if (finished) {
    const score = questions.filter((q, i) => answers[i] === q.correct).length
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Результат тесту</h1>
        <div className="rounded-lg border border-slate-300 bg-white p-6 text-center mb-6">
          <div className="text-5xl font-bold">
            {score} / {questions.length}
          </div>
          <div className="text-slate-600 mt-1">правильних відповідей</div>
        </div>

        <div className="space-y-3 mb-6">
          {questions.map((q, i) => {
            const ok = answers[i] === q.correct
            return (
              <div
                key={q.id}
                className="rounded-lg border border-slate-300 bg-white p-4"
              >
                <div className="font-semibold mb-1">
                  {i + 1}. {q.text}
                </div>
                <div className={ok ? 'text-green-700' : 'text-red-700'}>
                  {ok ? '✓ Правильно' : '✗ Неправильно'}
                </div>
                {!ok && (
                  <div className="text-sm mt-1">
                    Ваша відповідь:{' '}
                    {answers[i] === null ? 'не обрано' : q.options[answers[i] as number]}
                    <br />
                    Правильна відповідь: <b>{q.options[q.correct]}</b>
                  </div>
                )}
                <div className="text-sm text-slate-600 mt-1">{q.explanation}</div>
              </div>
            )
          })}
        </div>

        <div className="flex gap-2">
          <button
            onClick={restart}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
          >
            Повторити тест
          </button>
          <Link
            to="/"
            className="px-4 py-2 rounded-lg border border-slate-400"
          >
            До списку тем
          </Link>
        </div>
      </div>
    )
  }

  // ----- Екран питання -----
  const q = questions[current]
  const progress = (current / questions.length) * 100

  return (
    <div className="max-w-2xl mx-auto">
      <Link to={`/topic/${topic.id}`} className="text-blue-600 text-sm">
        ← {topic.title}
      </Link>
      <div className="flex items-center justify-between my-4">
        <h1 className="text-2xl font-bold">Тест</h1>
        <span className="text-slate-600">
          Питання {current + 1} / {questions.length}
        </span>
      </div>

      <div className="h-2 rounded bg-slate-200 mb-6">
        <div className="h-2 rounded bg-blue-600" style={{ width: `${progress}%` }} />
      </div>

      <h2 className="text-xl font-semibold mb-4">{q.text}</h2>

      <div className="space-y-2 mb-6">
        {q.options.map((option, index) => (
          <button
            key={option}
            onClick={() => setSelected(index)}
            className={
              selected === index
                ? 'block w-full text-left px-4 py-3 rounded-lg border-2 border-blue-600 bg-blue-50'
                : 'block w-full text-left px-4 py-3 rounded-lg border border-slate-300 bg-white hover:border-blue-600'
            }
          >
            {option}
          </button>
        ))}
      </div>

      <button
        onClick={next}
        disabled={selected === null}
        className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-40"
      >
        {current + 1 < questions.length ? 'Далі' : 'Завершити'}
      </button>
    </div>
  )
}