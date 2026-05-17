import React from 'react'

const ProjectComponent = (prop) => {
  return (
    <div className="project">
        <img src={prop.image} alt={prop.title} />
        <h2>{prop.title}</h2>
        <p>{prop.description}</p>
        <div className="stack">
            {prop.stack.map((element) => <div className="orange">{element}</div>)}
        </div>
    </div>
  )
}

export default ProjectComponent