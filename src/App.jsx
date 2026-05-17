import React from 'react'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Stack from './components/Stack'
import Projects from './components/Projects'
import About from './components/About'
import ProjectComponent from './components/ProjectComponent'


const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Footer />
    </>
  )
}

export default App