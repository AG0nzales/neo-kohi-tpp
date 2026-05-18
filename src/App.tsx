import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import FullWidthImage from './components/FullWidthImage/FullWidthImage'
import About from './components/About/About'
import Values from './components/Values/Values'
import Pillars from './components/Pillars/Pillars'
import Blog from './components/Blog/Blog'
import Products from './components/Products/Products'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <FullWidthImage
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1352&q=80"
          alt="Coffee farm landscape"
          half
        />
        <About />
        <Values />
        <Pillars />
        <Blog />
        <FullWidthImage
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1352&q=80"
          alt="Coffee beans close up"
        />
        <Products />
      </main>
      <Footer />
    </div>
  )
}

export default App
