import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className='navbar'>
      <div className='logo'>FoodKaz</div>

      <nav>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/menu'>Menu</Link>
        <Link to='/blog'>Blog</Link>
        <Link to='/contact'>Contact</Link>
      </nav>

      <button className='nav-btn'>Book a Table</button>
    </header>
  )
}

export default Navbar