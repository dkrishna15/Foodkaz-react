import menuData from '../data/menuData'
import FoodCard from './FoodCard'

function MenuSection() {
  return (
    <section className='menu-section'>
      <div className='section-title'>
        <h2>Our Signature Menu</h2>
      </div>

      <div className='menu-grid'>
        {menuData.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export default MenuSection