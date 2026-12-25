import Banner from '../../components/Banner/Banner'
import Card from '../../components/Card/Card'
import logements from '../../data/logements.json'
import homeBanner from '../../assets/home-banner.webp'
import './Home.scss'


//j'ai  importé l'image du fond d'écran du banner en utilisant la variable homeBanner
// je ne   pense pas avoir les bonnes  données pour les logements 


// a quoi correspont la variable ou le props  logement et  le rôle de la méthode mapn
function Home() {
  return (
    <main className="home">
      <Banner
        image={homeBanner}
        home={true}
        title={<>Chez vous, <br className="banner__br" />partout et ailleurs</>}
      />
      <section className="home__gallery">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            id={logement.id}
            cover={logement.cover}
            title={logement.title}
            location={logement.location}
          />
        ))}
      </section>
    </main>
  )
}

export default Home

// pour la page principale  on 'ffiche sur les carte que 
// cove ,title , location 