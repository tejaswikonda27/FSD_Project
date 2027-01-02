import { useState } from 'react'
import { Link } from 'react-router-dom'
import FeedbackCard from './FeedbackCard.tsx'

export default function FeedbackList({ feedback }) {
  const [search, setSearch] = useState('')
  const results = feedback.filter((f) =>
    f.comment.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fb-page">
      <h1>All feedback</h1>

      {feedback.length === 0 ? (
        <div className="fb-panel">
          <p>No feedback yet.</p>
          <Link to="/submit">Give the first feedback</Link>
        </div>
      ) : (
        <>
          <input className="fb-search" aria-label="Search comments" placeholder="Search comments"
            value={search} onChange={(e) => setSearch(e.target.value)} />
          {results.length === 0 && <p>No matching feedback.</p>}
          <div className="fb-list">
            {results.map((f) => <FeedbackCard key={f.id} {...f} />)}
          </div>
        </>
      )}
    </div>
  )
}
