function FoodCard({ item }) {
  return (
    <div className='food-card'>
      <img src={item.image} alt={item.name} />

      <div className='food-content'>
        <h3>{item.name}</h3>

        <p>{item.description}</p>

        <div className='food-bottom'>
          <span>${item.price}</span>

          <button>View Details</button>
        </div>
      </div>
    </div>
  )
}

export default FoodCard