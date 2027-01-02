import { Link, useParams } from 'react-router-dom'

export default function FeedbackDetail({ feedback }) {
  const { id } = useParams()
  const item = feedback.find((f) => f.id === Number(id))

  if (!item) return <h1>Feedback not found</h1>

  return (
    <div className="fb-page">
      <h1>{item.name}</h1>
      <div className="fb-panel">
        <p>Rating: {item.rating}/5</p>
        <p>{item.comment}</p>
        <Link to="/feedback">Back to all feedback</Link>
      </div>
    </div>
  )
}
