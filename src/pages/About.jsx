import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (
    <>
      <Navbar />

      <section className='page-banner'>
        <h1>About Us</h1>
      </section>

      <section className='about-page'>
        <div className='about-page-image'>
          <img
            src='https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop'
            alt='restaurant'
          />
        </div>

        <div className='about-page-content'>
          <h2>Luxury Dining Experience</h2>

          <p>
            FoodKaz offers world-class dishes crafted with passion,
            premium ingredients, and modern culinary techniques.
          </p>

          <p>
            Since 1998, we have been delivering unforgettable
            dining experiences for food lovers worldwide.
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default About