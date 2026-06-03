import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import QuestionPage from './pages/QuestionPage'

export default function App() {
  return (
    <div className="min-h-screen bg-void font-sans">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/question/:slug" element={<QuestionPage />} />
      </Routes>
    </div>
  )
}
