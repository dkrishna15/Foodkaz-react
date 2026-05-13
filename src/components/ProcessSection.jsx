function ProcessSection() {
  const process = [
    {
      id: 1,
      title: 'Choose Food',
      desc: 'Select your favorite dishes from our menu.',
    },

    {
      id: 2,
      title: 'Book Table',
      desc: 'Reserve your dining experience instantly.',
    },

    {
      id: 3,
      title: 'Enjoy Meal',
      desc: 'Experience luxury dining with premium taste.',
    },
  ]

  return (
    <section className='process-section'>
      <div className='section-title'>
        <span>PROCESS</span>
        <h2>Simple Dining Process</h2>
      </div>

      <div className='process-grid'>
        {process.map((item) => (
          <div className='process-card' key={item.id}>
            <div className='process-number'>0{item.id}</div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProcessSection