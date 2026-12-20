import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Topic from './pages/Topic'
import Molecules from './pages/Molecules'
import Test from './pages/Test'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white border-b border-slate-300">
        <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-6">
          <Link to="/" className="font-bold text-lg text-blue-600 flex-1">
            Молекулярний світ
          </Link>
          <Link to="/">Теми</Link>
          <Link to="/molecules">Молекули</Link>
        </nav>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topic/:id" element={<Topic />} />
          <Route path="/topic/:id/test" element={<Test />} />
          <Route path="/molecules" element={<Molecules />} />
        </Routes>
      </main>
    </div>
  )
}