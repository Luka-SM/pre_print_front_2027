import "./App.css"
import Home from "./pages/Home"
import QuizPage from "./pages/QuizPage"
import { Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/quiz-page" element={<QuizPage />} />
    </Routes>
  )
}
