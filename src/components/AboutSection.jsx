function AboutSection() {
  return (
    <section className='about-section'>
      <div className='about-image'>
        <img
          src='https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop'
          alt='about'
        />
      </div>

      <div className='about-content'>
        <span>ABOUT US</span>

        <h2>Crafting Luxury Dining Since 1998</h2>

        <p>
          We blend modern culinary techniques with timeless recipes
          to create unforgettable dining experiences.
        </p>

        <button>Learn More</button>
      </div>
    </section>
  )
}

export default AboutSection