import React from 'react'
import { Link } from 'react-router-dom'

const login = () => {
  return (
    <div className='h-auto bg-zinc-900 px-12 py-8 flex items-center justify-center'>
        <div className='bg-zinc-800 rounded-lg mt-20 mb-17 px-8 py-5 w-full md:w-3/6 lg:w-2/6'>
            <p className='text-zinc-200 text-xl'>Login</p>
            <div className='mt-4'>
                <label htmlFor="" className='text-zinc-400'>
                    Username
                </label>
                <input type="text" 
                className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
                placeholder='username'
                name='Username' required/>
            </div>
            <div className='mt-4'>
                <label htmlFor="" className='text-zinc-400'>
                    Password
                </label>
                <input type="text" 
                className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
                placeholder='password'
                name='password' required/>
            </div>
            <div className='mt-4'>
                <button htmlFor="" className='w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600'>
                    Login
                </button>
            </div>
            <p className='flex mt-4 item-center justify-center text-zinc-200 font-semibold'>Or</p>
            <p className='flex mt-4 item-center justify-center text-zinc-200 font-semibold'>
                Don't have an account? &nbsp; <Link to="/signup" className='text-zinc-200 hover:text-blue-500 underline '>SignUp</Link>
            </p>
        </div>
    </div>
  )
}

export default login