import React from 'react'

const Card = (props) => {
  return (
    <a href={props.elem.url} target="_blank" rel="noreferrer">
            <div>
              <img className='h-40 w-44 bg-white object-cover' src={props.elem.download_url} alt={props.elem.author} />
            </div>
            <h2 className='font-bold text-lg'>{props.elem.author}</h2>
          </a>
  )
}

export default Card
