import React from 'react'

function Card({name,age,bio}) {
  return (
    <div className="bg-blue-500 p-6 rounded-lg shadow-lg w-32 text-center">
        <h4>Name:{name}</h4>
        <h4>Age:{age}</h4>
        <p>Bio:{bio}</p>
    </div>
  )
}

export default Card