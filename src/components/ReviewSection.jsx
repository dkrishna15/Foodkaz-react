function ReviewSection() {
  const reviews = [
    {
      id: 1,
      name: 'John Smith',
      text: 'Absolutely amazing experience and premium food quality.',
    },

    {
      id: 2,
      name: 'Emma Watson',
      text: 'The atmosphere and food presentation were incredible.',
    },

    {
      id: 3,
      name: 'Michael Lee',
      text: 'One of the best luxury restaurants I have visited.',
    },
  ]

  return (
    <section className='review-section'>
      <div className='section-title'>
        <span>TESTIMONIALS</span>
        <h2>What Our Customers Say</h2>
      </div>

      <div className='review-grid'>
        {reviews.map((review) => (
          <div className='review-card' key={review.id}>
            <h3>{review.name}</h3>

            <p>{review.text}</p>

            <span>⭐⭐⭐⭐⭐</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ReviewSection