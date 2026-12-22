import { useState } from 'react'
import './Gallery.scss'

function Gallery({ pictures }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const totalPictures = pictures.length
  const showControls = totalPictures > 1

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalPictures - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalPictures - 1 ? 0 : prev + 1))
  }

  if (totalPictures === 0) return null

  return (
    <div className="gallery">
      <img
        src={pictures[currentIndex]}
        alt={`Image ${currentIndex + 1}`}
        className="gallery__image"
      />
      {showControls && (
        <>
          <button className="gallery__arrow gallery__arrow--left" onClick={handlePrevious}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="gallery__arrow gallery__arrow--right" onClick={handleNext}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
          <span className="gallery__counter">{currentIndex + 1}/{totalPictures}</span>
        </>
      )}
    </div>
  )
}

export default Gallery
