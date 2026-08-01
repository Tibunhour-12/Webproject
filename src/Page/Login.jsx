import React, { useState } from 'react'
import Homepage from './Homepage'
import { useNavigate } from 'react-router-dom'
import Register from './Register'
import { useAuth } from '../hook/Auth'
import { signInAnonymously, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../config/firebase'
const Login = () => {
    const navigate = useNavigate()
    const[email,setemail]=useState('')
    const[password,setpassword]=useState('')
    const[error,seterror]=useState('')
    const[loading,setloading]=useState(false)

const handleLogin=async(e)=>{
e.preventDefault()    
    setloading(true)
    try{
await signInWithEmailAndPassword(auth, email, password)  
       navigate('/')
    }
    catch(err){
        seterror("Invaild password or email")
    }
    finally{
        setloading(false)
    }
}
  return (
    <>
        <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md border border-white/10 rounded-3xl shadow-2xl shadow-black/40 p-8 bg-slate-900">
            <h1 className="text-3xl font-bold text-amber-500 text-center">
                Login 
            </h1>
            <p className="text-slate-400 text-sm text-center mt-2">Login to continue to your account</p>

            <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
                <label className="text-slate-300 text-sm font-medium mb-1.5 block">Email</label>
                <input
                type="email"
                placeholder="Enter your Email"
                onChange={(e)=>setemail(e.target.value)}
                className="w-full h-12 bg-slate-800 border border-white/10 rounded-xl px-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                />
            </div>

            <div>
                <label className="text-slate-300 text-sm font-medium mb-1.5 block">Password</label>
                <input
                type="password"
                placeholder="Enter your password"
                onChange={(e)=>setpassword(e.target.value)}
                className="w-full h-12 bg-slate-800 border border-white/10 rounded-xl px-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                />
                </div>
                {error && (
                            <p className="text-red-400 text-sm text-center">{error}</p>
                        )}

            <div className="flex justify-end">
                <a href="#" className="text-sm text-amber-400 hover:text-amber-300 transition-colors"
                >
                Forgot password?
                </a>
            </div>
                   <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl font-semibold text-slate-900 bg-gradient-to-r from-amber-400 to-orange-500 hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-amber-500/20 disabled:opacity-60"
            >
                {loading ? 'Logging in...' : 'Login'}
            </button>
            </form>
            <p className="text-slate-400 text-sm text-center mt-6">
            Don't have an account?{" "}
            <a href="#" className="text-amber-400 hover:text-amber-300 font-medium transition-colors"  onClick={()=>navigate('/Register')}>
                Sign up
            </a>
            </p>
        </div>
        </div>
    </>
  )
}

export default Login