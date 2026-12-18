import { useState } from 'react'
import { molecules } from '../data/molecules'
import MoleculeViewer from '../components/MoleculeViewer'

export default function Molecules() {
  const [selectedId, setSelectedId] = useState(molecules[0].id)
  const molecule = molecules.find((m) => m.id === selectedId)!

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Перегляд молекул</h1>
      <p className="text-slate-600 mb-6">
        Обертайте модель мишею, масштабуйте колесом миші.
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <MoleculeViewer xyz={molecule.xyz} />
        </div>

        <div className="md:w-80 space-y-4">
          <div className="rounded-lg border border-slate-300 bg-white p-4">
            <h2 className="font-semibold mb-2">Оберіть молекулу</h2>
            <div className="flex flex-col gap-2">
              {molecules.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedId(m.id)}
                  className={
                    m.id === selectedId
                      ? 'px-4 py-2 rounded-lg bg-blue-600 text-white text-left'
                      : 'px-4 py-2 rounded-lg border border-slate-400 text-left'
                  }
                >
                  {m.name} ({m.formula})
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-300 bg-white p-4">
            <h2 className="font-semibold mb-2">Параметри</h2>
            <table className="w-full text-sm">
              <tbody>
                {molecule.info.map((row) => (
                  <tr key={row.label}>
                    <td className="py-1 text-slate-600">{row.label}</td>
                    <td className="py-1 text-right font-semibold">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}