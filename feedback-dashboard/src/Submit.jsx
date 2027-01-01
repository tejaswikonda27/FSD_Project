import { useState } from 'react'
import StarRating from './StarRating.tsx'

export default function Submit() {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !comment.trim() || rating === 0) {
      setMessage('Please fill in all fields and choose a rating.')
      return
    }
    setMessage(`Thank you, ${name}!`)
    setName('')
    setRating(0)
    setComment('')
  }

  return (
    <>
      <h1>Give Feedback</h1>
      <form onSubmit={handleSubmit}>
        <p><input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} /></p>
        <StarRating value={rating} onChange={setRating} />
        <p><textarea placeholder="Your feedback" value={comment} onChange={(e) => setComment(e.target.value)} /></p>
        <button type="submit">Submit</button>
      </form>
      <p>{message}</p>
    </>
  )
}