import { useState } from 'react'
import { Link } from 'react-router-dom'
import StarRating from './StarRating.tsx'

export default function Submit({ onAdd }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [thanks, setThanks] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !comment.trim() || rating === 0) {
      setError('Please fill in all fields and choose a rating.')
      setThanks('')
      return
    }
    onAdd({ name: name.trim(), rating, comment: comment.trim() })
    setThanks(`Thank you, ${name.trim()}!`)
    setError('')
    setName('')
    setRating(0)
    setComment('')
  }

  return (
    <div className="fb-page">
      <h1>Share your experience</h1>
      <p className="fb-sub">Tell us what worked and what could be better.</p>

      <form className="fb-panel" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />

        <span className="fb-label">Your rating</span>
        <div className="fb-stars">
          <StarRating value={rating} onChange={setRating} />
        </div>

        <label htmlFor="comment">Your feedback</label>
        <textarea id="comment" rows={5} value={comment} onChange={(e) => setComment(e.target.value)} />

        {error && <p className="fb-error" role="alert">{error}</p>}
        <button type="submit" className="fb-submit">Submit feedback</button>

        {thanks && (
          <p className="fb-thanks" role="status">
            {thanks} <Link to="/feedback">View all feedback</Link>
          </p>
        )}
      </form>
    </div>
  )
}
