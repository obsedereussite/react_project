import './Rating.scss'

function Rating({ rating }) {
  const ratingNumber = parseInt(rating, 10)
  const maxRating = 5

  return (
    <div className="rating">
      {[...Array(maxRating)].map((_, index) => (
        <svg
          key={index}
          className={`rating__star ${index < ratingNumber ? 'rating__star--filled' : ''}`}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default Rating
