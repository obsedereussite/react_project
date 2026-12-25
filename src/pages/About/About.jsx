import Banner from '../../components/Banner/Banner'
import Collapse from '../../components/Collapse/Collapse'
import aboutBanner from '../../assets/about-section.webp'
import './About.scss'

const aboutData = [
  {
    title: 'Fiabilité',
    content: 'Les annonces postées sur Kasa garantissent une fiabilité totale. Les photos sont conformes aux logements, et toutes les informations sont régulièrement vérifiées par nos équipes.'
  },
  {
    title: 'Respect',
    content: 'La bienveillance fait partie des valeurs fondamentales de Kasa. Tout comportement discriminatoire ou de perturbation du voisinage entraînera une exclusion de notre plateforme.'
  },
  {
    title: 'Service',
    content: 'Nos équipes sont à votre disposition pour vous fournir une expérience parfaite. N\'hésitez pas à nous contacter si vous avez la moindre question.'
  },
  {
    title: 'Sécurité',
    content: 'La sécurité est la priorité de Kasa. Pour chaque logement, les propriétaires complètent une fiche de contrôle rigoureuse pour garantir votre sécurité.'
  }
]

function About() {
  return (
    <main className="about">
      <Banner
        image={aboutBanner}
        about={true}
      />
      <section className="about__collapses">
        {aboutData.map((item, index) => (
          <Collapse key={index} title={item.title}>
            <p>{item.content}</p>
          </Collapse>
        ))}
      </section>
    </main>
  )
}

export default About
