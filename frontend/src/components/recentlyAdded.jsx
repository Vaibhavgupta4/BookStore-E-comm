import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Bookcard from './bookCard.jsx'
import Loader from './loader.jsx'

const recentlyAdded = () => {
    const [data, setData] = useState()
    useEffect(() => {
       const fetch = async () => {
        const response = await axios.get("http://localhost:1000/api/v1/get-recent-books");
        setData(response.data.data);
    }
        fetch()

},[])


    return (
        
        <div className="mt-8 px-4">
            <h4 className="text-3xl text-yellow-100">Recently added books</h4>
            {!data && <div className='flex item-center justify-center mt-8'> 
                <Loader />{""}
                </div>}
            <div className="grid px-2 md:px-12 grid-cols-1 sm:grid-cols-3 my-8 md:grid-cols-4 gap-4">
                {data && data.map((item, i) =><div key={i}><Bookcard data={ item }/> 
                </div>)}
            </div>
        </div>
    )
}
export default recentlyAdded