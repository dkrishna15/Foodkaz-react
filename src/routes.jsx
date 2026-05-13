import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import BlogSingle from './pages/BlogSingle'
import MenuSingle from './pages/MenuSingle'
import NotFound from './pages/NotFound'

function RoutesPage() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/menu' element={<Menu />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/blog' element={<Blog />} />
      <Route path='/blog-single' element={<BlogSingle />} />
      <Route path='/menu-single' element={<MenuSingle />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default RoutesPage