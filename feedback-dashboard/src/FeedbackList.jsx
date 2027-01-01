import { useState } from 'react'
import FeedbackCard from './FeedbackCard.tsx'
import { feedback } from './data.js'

export default function FeedbackList() {
  const [search, setSearch] = useState('')
  const results = feedback.filter((f) =>
    f.comment.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <h1>All Feedback</h1>
      <input placeholder="Search comments" value={search} onChange={(e) => setSearch(e.target.value)} />
      {results.length === 0 && <p>No feedback found</p>}
      <div className="cards">
        {results.map((f) => <FeedbackCard key={f.id} {...f} />)}
      </div>
    </>
  )
}