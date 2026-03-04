import React, { useContext, useState } from 'react'
import loginIcons from '../assest/signin.gif'
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { Link, useNavigate } from 'react-router-dom'
import SummaryApi from '../common'
import { toast } from 'react-toastify';
import Conetxt from '../context'
const Login = () => {
  // hide password by default
  const [showPassword, setShowPassword] = useState(false)
  const [data, setData] = useState({
    email: "",
    password: ""
  })
  const navigate = useNavigate()
  const {fetchUserDetails, fetchUserAddToCart} = useContext(Conetxt)
  
  // handle input changes
  const handleOnChange = (e) => {
    const { name, value } = e.target
    setData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // handle submit
  const handleSubmit = async(e) => {
    e.preventDefault()
    const dataResponse = await fetch(SummaryApi.signIn.url,{
      method : SummaryApi.signIn.method,
      credentials : 'include',
      
      headers :{
        "content-type" : "application/json"
      },
      body :JSON.stringify(data)
    })
    const dataApi = await dataResponse.json()
    if(dataApi.success){
      toast.success(dataApi.message)
      navigate('/')
      fetchUserDetails()
      fetchUserAddToCart()
    }
    if(dataApi.error){
      toast.error(dataApi.message)
    }
  }

  return (
    <section id="login">
      <div className='mx-auto container p-4'>
        <div className='bg-white p-5 w-full max-w-sm mx-auto rounded-2xl shadow-md'>
          <div className='w-20 h-20 mx-auto'>
            <img src={loginIcons} alt='login icon' />
          </div>

          <form className='pt-6_flex flex-col gap-2' onSubmit={handleSubmit}>
            {/* Email field */}
            <div className='grid mb-4'>
              <label>Email:</label>
              <div className='bg-slate-100 p-2 rounded-md'>
                <input
                  type='email'
                  placeholder='Enter email'
                  value={data.email}
                  name='email'
                  onChange={handleOnChange}
                  className='w-full h-full outline-none bg-transparent'
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label>Password:</label>
              <div className='bg-slate-100 p-2 flex items-center rounded-md'>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder='Enter password'
                  value={data.password}
                  name='password'
                  onChange={handleOnChange}
                  className='w-full h-full outline-none bg-transparent'
                  required
                />
                <div
                  className='cursor-pointer text-xl ml-2'
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>

              {/* ✅ Fixed path here */}
              <Link
                to={'/forgot-password'}
                className='block w-fit ml-auto hover:text-red-600 mt-1'
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit button */}
            <button
              type='submit'
              className='bg-red-600 hover:bg-red-700 text-white px-6 py-2 w-full max-w-[150px] rounded-full hover:scale-110 transition-all mx-auto block mt-6'
            >
              Login
            </button>
          </form>

          {/* Signup link */}
          <p className='my-5 text-center'>
            Don't have an account?{" "}
            <Link
              to={"/sign-up"}
              className='text-red-600 hover:text-red-700 hover:underline'
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Login
