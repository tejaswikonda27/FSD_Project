import { Link } from 'react-router-dom'

type FeedbackCardProps = {
  id: number
  name: string
  rating: number
  comment: string
}

export default function FeedbackCard({ id, name, rating, comment }: FeedbackCardProps) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Rating: {rating}/5</p>
      <p>{comment}</p>
      <Link to={`/feedback/${id}`}>View details</Link>
    </div>
  )
}