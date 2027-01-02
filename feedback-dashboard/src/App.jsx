import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout.jsx'
import Submit from './Submit.jsx'
import Home from './home.jsx'
import FeedbackList from './FeedbackList.jsx'
import FeedbackDetail from './FeedbackDetail.jsx'
import './feedback.css'

// Read saved feedback; start empty if nothing (or something broken) is stored
function loadFeedback() {
  try {
    const saved = JSON.parse(localStorage.getItem('feedback'))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function App() {
  const [feedback, setFeedback] = useState(loadFeedback)

  function addFeedback(entry) {
    const updated = [{ id: Date.now(), ...entry }, ...feedback]
    setFeedback(updated)
    localStorage.setItem('feedback', JSON.stringify(updated))
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/submit" element={<Submit onAdd={addFeedback} />} />
        <Route path="/feedback" element={<FeedbackList feedback={feedback} />} />
        <Route path="/feedback/:id" element={<FeedbackDetail feedback={feedback} />} />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Route>
    </Routes>
  )
}
