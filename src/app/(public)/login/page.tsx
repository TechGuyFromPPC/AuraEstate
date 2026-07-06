'use client'

import { useState } from 'react'
import { login, signup } from '../../auth-actions'

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [accountType, setAccountType] = useState<'user' | 'owner'>('user')

  return (
    <div className="flex justify-center items-center min-h-screen p-4 bg-zinc-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-zinc-200">
        
        {/* Welcome Message */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-zinc-900">
            {isSignUp ? 'Join us today!' : 'Welcome back'}
          </h1>
          <p className="text-zinc-500 mt-2">
            {isSignUp 
              ? 'Create your account to get started.' 
              : 'Please enter your details to sign in.'}
          </p>
        </div>

        {/* Toggle between User and Owner */}
        <div className="flex gap-2 mb-8 bg-zinc-100 p-1 rounded-lg">
          <button 
            type="button"
            onClick={() => setAccountType('user')}
            className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
              accountType === 'user' 
                ? 'bg-white text-sky-600 shadow-sm' 
                : 'text-zinc-500 hover:text-zinc-700'
            }`}
          >
            User
          </button>
          <button 
            type="button"
            onClick={() => setAccountType('owner')}
            className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
              accountType === 'owner' 
                ? 'bg-white text-sky-600 shadow-sm' 
                : 'text-zinc-500 hover:text-zinc-700'
            }`}
          >
            Property Owner
          </button>
        </div>

        {/* The Form */}
        <form action={isSignUp ? signup : login} className="flex flex-col gap-4">
          <input 
            name="email" 
            type="email" 
            placeholder="Email address" 
            required 
            className="w-full p-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-sky-500 outline-none" 
          />
          <input 
            name="password" 
            type="password" 
            placeholder="Password" 
            required 
            className="w-full p-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-sky-500 outline-none" 
          />
          
          {/* Added Fields for Sign Up */}
          {isSignUp && (
            <>
              <input 
                name="fullName" 
                type="text" 
                placeholder="Full Name" 
                required 
                className="w-full p-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-sky-500 outline-none" 
              />
              <input 
                name="phoneNumber" 
                type="tel" 
                placeholder="Phone Number" 
                required 
                className="w-full p-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-sky-500 outline-none" 
              />
            </>
          )}
          
          <input type="hidden" name="role" value={accountType} />

          <button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-lg transition-colors mt-2">
            {isSignUp ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        {/* Dynamic Sign Up Link */}
        <p className="mt-6 text-center text-sm text-zinc-600">
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <button 
            type="button"
            onClick={() => setIsSignUp(!isSignUp)} 
            className="text-sky-600 font-bold hover:underline"
          >
            {isSignUp ? 'Log in' : `Sign up as ${accountType}`}
          </button>
        </p>
      </div>
    </div>
  )
}