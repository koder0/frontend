import React from 'react'
import image from '../assets/herobg.jpg'

const Hero = () => {
  return (
    <section id='hero' style={{backgroundImage: `url(${image})`}}>
      <div>
        <h1>Hi,<br/>I am<br/><span>John Doe!</span></h1>
      </div>
    </section>
  )
}

export default Hero