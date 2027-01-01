import { Routes, Route, Link, useParams } from 'react-router-dom'
import Layout from './Layout.jsx'

function Home() {
  return <h1>Feedback Dashboard</h1>
}

function Submit() {
  return <h1>Give Feedback</h1>
}

function FeedbackList() {
  return (
    <>
      <h1>All Feedback</h1>
      <Link to="/feedback/1">View feedback 1</Link>
    </>
  )
}

function FeedbackDetail() {
  const { id } = useParams()
  return <h1>Feedback #{id}</h1>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/submit" element={<Submit />} />
        <Route path="/feedback" element={<FeedbackList />} />
        <Route path="/feedback/:id" element={<FeedbackDetail />} />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Route>
    </Routes>
  )
}