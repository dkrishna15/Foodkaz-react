import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Blog() {
  const blogs = [
    {
      id: 1,
      title: 'Top Luxury Dining Trends',
      image:
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop',
    },

    {
      id: 2,
      title: 'How We Craft Premium Recipes',
      image:
        'https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=1200&auto=format&fit=crop',
    },
  ]

  return (
    <>
      <Navbar />

      <section className='page-banner'>
        <h1>Latest Blogs</h1>
      </section>

      <section className='blog-section'>
        <div className='blog-grid'>
          {blogs.map((blog) => (
            <div className='blog-card' key={blog.id}>
              <img src={blog.image} alt={blog.title} />

              <div className='blog-content'>
                <h3>{blog.title}</h3>

                <button>Read More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Blog