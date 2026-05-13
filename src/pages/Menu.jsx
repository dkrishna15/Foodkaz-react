import Navbar from '../components/Navbar'
import MenuSection from '../components/MenuSection'
import Footer from '../components/Footer'

function Menu() {
  return (
    <>
      <Navbar />

      <section className='page-banner'>
        <h1>Our Menu</h1>
      </section>

      <MenuSection />

      <Footer />
    </>
  )
}

export default Menu