// src/Page/Register.jsx
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth } from '../config/firebase'
const Register = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegsiter=async(e)=>{
    e.preventDefault()
    setError('')
    if(password !==confirm){
      setError("Password don't match")
      return
    }
    if(password.length<6){
      setError("Password must be at least 6 charchters")
      return
    }
    setLoading(false)
    try{
      const userCredential=await createUserWithEmailAndPassword(auth,email,password)
      await updateProfile(userCredential.user,{displayName:name})
      navigate('/Login')

    }catch(err){
      if(err.code==='email-already-in-use'){
        setError('Email is already registered')
      }
      else{
        setError('Something went wrong, Try again ')
      }
    }
    finally{
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md border border-white/10 rounded-3xl shadow-2xl shadow-black/40 p-8 bg-slate-900">
        <h1 className="text-3xl font-bold text-amber-500 text-center">
          Create Account
        </h1>
        <p className="text-slate-400 text-sm text-center mt-2">Sign up to get started</p>

        <form onSubmit={handleRegsiter} className="mt-8 space-y-5">
          <div>
            <label className="text-slate-300 text-sm font-medium mb-1.5 block">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              onChange={(e)=>setName(e.target.value)}
              className="w-full h-12 bg-slate-800 border border-white/10 rounded-xl px-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="text-slate-300 text-sm font-medium mb-1.5 block">Email</label>
            <input
              type="email"
              placeholder="Enter your Email"
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full h-12 bg-slate-800 border border-white/10 rounded-xl px-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="text-slate-300 text-sm font-medium mb-1.5 block">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full h-12 bg-slate-800 border border-white/10 rounded-xl px-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="text-slate-300 text-sm font-medium mb-1.5 block">Comfrim</label>
            <input
              type="password"
              placeholder="Enter your password"
              onChange={(e)=>setConfirm(e.target.value)}
              className="w-full h-12 bg-slate-800 border border-white/10 rounded-xl px-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
            />
          </div>
             {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

         <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl font-semibold text-slate-900 bg-gradient-to-r from-amber-400 to-orange-500 hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-amber-500/20 disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-slate-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <a 
            href="#"
            onClick={() => navigate('/Login')}
            className="text-amber-400 hover:text-amber-300 font-medium transition-colors"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  )
}

export default Register