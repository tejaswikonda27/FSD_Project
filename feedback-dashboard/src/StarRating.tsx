type StarRatingProps = {
  value: number
  onChange: (rating: number) => void
}

export default function StarRating({ value, onChange }: StarRatingProps) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <button type="button" key={star} onClick={() => onChange(star)} aria-label={`${star} stars`}>
          {star <= value ? '★' : '☆'}
        </button>
      ))}
    </div>
  )
}