import React from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import Loader from '../components/loader.jsx'
import Bookcard from '../components/bookCard.jsx'

const AllBooks = () => {
    const [data, setData] = useState()
    useEffect(() => {
       const fetch = async () => {
        const response = await axios.get("http://localhost:1000/api/v1/get-books");
        setData(response.data.data);
    }
        fetch()

},[])

  return (
    <div>
      <div className="bg-zinc-900 h-auto px-12 py-8 ">
            <h4 className="text-3xl text-yellow-100">All books</h4>
            {!data && <div className='flex item-center justify-center mt-8'> 
                <Loader />{""}
                </div>}
            <div className="grid grid-cols-1 sm:grid-cols-3 my-8 md:grid-cols-4 gap-4">
                {data && data.map((item, i) =>
                <div key={i}>
                  <Bookcard data={ item }/> 
                </div>)}
            </div>
      </div>
    </div>
  )
}

export default AllBooks;