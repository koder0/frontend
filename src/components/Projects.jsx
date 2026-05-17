import React, { useState, useEffect } from 'react'
import ProjectComponent from './ProjectComponent'

const [projects, setProjects] = useState([])
useEffect(() => {
  fetch("data.json")
    .then(response => response.json())
    .then(data => setProjects(data))
}, [])
const Projects = () => {

  return (
    <div className='projects-container'>
        <h1>Projects</h1>
        <div className='projects'>
            {projects.map((item) => 
                <ProjectComponent {...item}  />
            )}
        </div>
    </div>
  )
}

export default Projects