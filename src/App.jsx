import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Recipes from './pages/Recipes'
import Weather from './pages/Weather'
import Movies from './pages/Movies'
import News from './pages/News'
function App() {
  return (
    <>
      <Navbar />
      <main className="container-fluid px-4 py-4 app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path='/movies' element={<Movies/>}/>
          <Route path="/weather" element={<Weather />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/news" element={<News/>} />
        </Routes>
      </main>
    </>
  )
}

export default App
