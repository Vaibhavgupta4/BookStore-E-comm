import React from 'react'
import { Link } from 'react-router-dom'

const bookCard = ({data}) => {
  return (
    <>
        <Link to={`/view-book/${data._id}`}>
            <div className='bg-zinc-800 rounded p-4 flex flex-col'>
                <div className='bg-zinc-900 rounded hover:scale-105 hover:shadow-lg flex items-center justify-center transition duration-300 ease-in-out cursor-pointer'>
                    <img src={data.url} alt={data.title} className='h-[25vh]' />
                </div>
                <h2 className='mt-4 text-xl text-white font-semibold'>{data.title}</h2>
                <p className='mt-2 text-zinc-400 font-semibold'>by {data.author}</p>
                <p className='mt-2 text-zinc-200 font-semibold text-xl'> ₹ {data.price}</p>
            </div>
            
        </Link>
    </>
  )
}

export default bookCard