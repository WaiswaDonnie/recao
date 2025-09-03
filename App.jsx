import React from 'react'
import './App.css'
import Header from './Header'
import Hero from './Hero'
import About from './About'
import Projects from './Projects'
import Impact from './Impact'
import Donation from './Donation'
import Testimonials from './Testimonials'
import News from './News'
import Newsletter from './Newsletter'
import Contact from './Contact'
import Footer from './Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Impact />
      <Donation />
      <Testimonials />
      <News />
      <Newsletter />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

