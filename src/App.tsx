import "./App.css"
import Home from "./pages/Home"
import QuizPage from "./pages/QuizPage"
import { Routes, Route } from 'react-router-dom';
import Results from "./pages/Results";

export default function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/quiz-page" element={<QuizPage />} />
      <Route path="/results" element={<Results />} />
    </Routes>
  )
}
