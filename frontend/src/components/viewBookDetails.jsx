import React from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import Loader from './loader.jsx'
import { useParams } from 'react-router-dom'
import { GrLanguage } from 'react-icons/gr'
import bookCard from './bookCard'

const viewBookDetails = () => {
    const {id} = useParams();
    const [data, setData] = useState()
    useEffect(() => {
       const fetch = async () => {
        const response = await axios.get(`http://localhost:1000/api/v1/get-book/${id}`);
        setData(response.data.data);
    }
        fetch() 

},[])


  return (
    <>
        {data && (
            <div className="px-4 md:px-12 py-8 bg-zinc-900 flex flex-col md:flex-row gap-8">
                <div className="bg-zinc-800 rouned p-4 h-[60vh] lg:h-[84vh] w-full lg:w-3/6 flex item-center justify-center">
                    {" "}
                    <img src={data.url} alt="/" className='h-[50vh] lg:h-[70vh] mt-5 rounded' />
                </div>
                <div className='p-4 w-full lg:w-3/6'>
                    <h1 className='text-4xl text-zinc-300 font-semibold'>{data.title}</h1>
                    <p className='text-zinc-400 mt-1'>{data.author}</p>
                    <p className='text-zinc-500 mt-4 text-xl'>{data.desc}</p>
                    <p className='text-zinc-400 mt-4 flex item-center justify-start'>
                    <GrLanguage className="me-3" />{data.language}</p>
                    <p className='mt-4 text-zinc-100 text-4xl font-semibold'>Price: ₹{data.price}</p>
                </div>
            </div> 
        )}
        {!data && <div className='flex item-center justify-center mt-8'> 
                <Loader />{""}
                </div>}
        
        
        
    </>
  )
}

export default viewBookDetails;