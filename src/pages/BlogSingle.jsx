import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function BlogSingle() {
  return (
    <>
      <Navbar />

      <section className='blog-single'>
        <img
          src='https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop'
          alt='blog'
        />

        <div className='blog-single-content'>
          <h1>Top Luxury Dining Trends</h1>

          <p>
            Discover the latest fine dining trends shaping the
            restaurant industry today.
          </p>

          <p>
            From artistic plating to fusion flavors, luxury dining
            continues to evolve and redefine experiences.
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default BlogSingle