import React, { useEffect, useState } from 'react'

const Stack = () => {
  const [tech, setTech] = useState([])
  useEffect(()=>{

    setTech([
        {"name": "HTML", "experience":5},
        {"name": "CSS", "experience":5},
        {"name": "JavaScript", "experience":5},
        {"name": "ReactJS", "experience":4},
        {"name": "VueJS", "experience":3},
        {"name": "Angular", "experience":3},
    ])

  },[])
  return (
    <section id='stack'>
      <div className='stack-items'>
        {
            tech.map(item => <div>
                <h2>{item.name}</h2>
                <h3>{item.experience} Years Experience</h3>
            </div>)
        }
      </div>
    </section>
  )
}

export default Stack