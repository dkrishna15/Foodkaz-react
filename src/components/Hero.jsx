import { motion } from 'framer-motion'

function Hero() {
  return (
    <section className='hero'>
      <motion.div
        className='hero-content'
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <span className='rating'>
          ⭐ 4.8 (120+ Reviews)
        </span>

        <h1>
          Where Every <br />
          Bite Tells <br />
          a Story
        </h1>

        <p>
          Step into a world of rich flavors and exquisite
          presentation.
        </p>

        <div className='hero-buttons'>
          <button>Explore Menu</button>

          <button className='outline'>
            Book a Table
          </button>
        </div>
      </motion.div>

      <motion.div
        className='hero-image'
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src='https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop'
          alt='food'
        />
      </motion.div>
    </section>
  )
}

export default Hero