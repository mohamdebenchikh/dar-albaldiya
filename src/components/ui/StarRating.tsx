import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  size?: number
}

export default function StarRating({ rating, size = 16 }: StarRatingProps) {
  return (
    <div className="flex text-secondary-fixed-dim">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className="text-secondary-fixed-dim"
          fill={star <= Math.floor(rating) ? "currentColor" : "none"}
        />
      ))}
    </div>
  )
}
