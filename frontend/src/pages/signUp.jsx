import React, { use } from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios';

export const signUp = () => {
    const [values, setValues] = useState({
        username: '',
        email: '',
        password: '',
        address: ''
    });
    const change = (e) => {
        setValues({...values, [e.target.name]: e.target.value});
    }
    const submit = async () => {
        try {
            if(values.username === " " || values.email === " " || values.password === " " || values.address === " ") {
                alert("All fields are required");
            }
            // else {
            //     const res = await axios.post("http://localhost:1000/api/v1/signup", values);
            //     navigate("/login");
            //     alert(res.data.message);
            // }
        }
        catch (error) {
            console.log(error);
        }
    }
  return (
    <div className='h-auto bg-zinc-900 px-12 py-8 flex items-center justify-center'>
        <div className='bg-zinc-800 rounded-lg px-8 py-5 w-full md:w-3/6 lg:w-2/6'>
            <p className='text-zinc-200 text-xl'>Sign Up</p>
            <div className='mt-4'>
                <label htmlFor="" className='text-zinc-400'>
                    Username
                </label>
                <input type="text" 
                className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
                placeholder='username'
                name='Username' required
                value={values.username}
                onChange={change}/>
            </div>
            <div className='mt-4'>
                <label htmlFor="" className='text-zinc-400'>
                    Email
                </label>
                <input type="text" 
                className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
                placeholder='xyz@example.com'
                name='Email' required 
                value={values.email}
                onChange={change}/>
            </div>
            <div className='mt-4'>
                <label htmlFor="" className='text-zinc-400'>
                    Password
                </label>
                <input type="text" 
                className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
                placeholder='password'
                name='password' required
                value={values.password}
                onChange={change}/>
            </div>
            <div className='mt-4'>
                <label htmlFor="" className='text-zinc-400'>
                    Address
                </label>
                <textarea 
                className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
                row='5'
                placeholder='address'
                name='address' required
                value={values.address}
                onChange={change}/>
            </div>
            <div className='mt-4'>
                <button htmlFor="" className='w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600' onClick={submit}>
                    Sign Up
                </button>
            </div>
            <p className='flex mt-4 item-center justify-center text-zinc-200 font-semibold'>Or</p>
            <p className='flex mt-4 item-center justify-center text-zinc-200 font-semibold'>
                Already have an account? &nbsp; <Link to="/login" className='text-zinc-200 hover:text-blue-500 underline'>Login</Link>
            </p>
        </div>
    </div>
  )
}

export default signUp