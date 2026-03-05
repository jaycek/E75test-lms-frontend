import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { loginUser } from "../services/userapi";

const Login = () => {
    const [data, setData] = useState({ email: "", password: "" })

    const handleChange = (event) => {
        setData((prev) => ({ ...prev, [event.target.name]: event.target.value }))
    }

    const navigate = useNavigate()
    const handleSubmit = async (event) => {
        try {
            event.preventDefault()
            // const response = await axios.post("http://localhost:3000/users/login", data, { withCredentials: true })
            await loginUser(data)
            alert("Login success")
            navigate('/')
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-100'>
            <div className='bg-white p-8 rounded-2xl shadow-md w-full max-w-md'>

                <h1 className='text-2xl font-bold text-center text-gray-800 mb-6'>
                    Welcome Back
                </h1>

                <form className='flex flex-col gap-4' onSubmit={handleSubmit}>

                    <div className='flex flex-col gap-1'>
                        <label htmlFor="email" className='text-sm font-medium text-gray-600'>Email</label>
                        <input
                            type="text"
                            name="email"
                            id="email"
                            onChange={handleChange}
                            placeholder='you@example.com'
                            className='border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                        />
                    </div>

                    <div className='flex flex-col gap-1'>
                        <label htmlFor="password" className='text-sm font-medium text-gray-600'>Password</label>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            onChange={handleChange}
                            placeholder='••••••••'
                            className='border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                        />
                    </div>

                    <button
                        type="submit"
                        className='mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200'
                    >
                        Log In
                    </button>

                </form>

                <p className='text-center text-sm text-gray-500 mt-4'>
                    Don't have an account?{' '}
                    <span
                        onClick={() => navigate('/signup')}
                        className='text-blue-600 hover:underline cursor-pointer font-medium'
                    >
                        Sign up
                    </span>
                </p>

            </div>
        </div>
    )
}

export default Login