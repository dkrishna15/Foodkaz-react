import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function MenuSingle() {
  return (
    <>
      <Navbar />

      <section className='menu-single'>
        <div className='menu-single-image'>
          <img
            src='https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop'
            alt='food'
          />
        </div>

        <div className='menu-single-content'>
          <h1>Velvet Truffle Risotto</h1>

          <p>
            Creamy risotto infused with premium truffle essence and
            topped with parmesan cheese.
          </p>

          <h2>$120</h2>

          <button>Order Now</button>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default MenuSingle