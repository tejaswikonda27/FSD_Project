import { Link, useParams } from 'react-router-dom'
import { feedback } from './data.js'

export default function FeedbackDetail() {
  const { id } = useParams()
  const item = feedback.find((f) => f.id === Number(id))

  if (!item) return <h1>Feedback not found</h1>

  return (
    <>
      <h1>{item.name}</h1>
      <p>Rating: {item.rating}/5</p>
      <p>{item.comment}</p>
      <Link to="/feedback">Back to all feedback</Link>
    </>
  )
}