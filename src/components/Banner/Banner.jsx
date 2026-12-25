import './Banner.scss'

function Banner({ title, image, about, home }) {
  return (
    <div className={`banner ${about ? 'banner--about' : ''} ${home ? 'banner--home' : ''}`}>
      {image && <img src={image} alt="Bannière" className="banner__image" />}
      <div className="banner__overlay" />
      {title && <h1 className="banner__title">{title}</h1>}
    </div>
  )
}

export default Banner


