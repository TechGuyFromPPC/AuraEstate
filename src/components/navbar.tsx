import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  return (
    <>
      {/* 
        Safe Server-Side Style Injection: 
        This fixed, full-screen background layer sits perfectly behind all your pages.
      */}
      <div 
        className="fixed inset-0 -z-50 pointer-events-none" 
        style={{
          backgroundColor: '#f8fafc',
          backgroundImage: 'radial-gradient(circle at 85% 85%, rgba(14, 165, 233, 0.15) 0%, transparent 60%), radial-gradient(circle at 15% 15%, rgba(6, 182, 212, 0.12) 0%, transparent 50%)',
          backgroundAttachment: 'fixed'
        }}
      />

      <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-900 text-white z-50 border-b border-slate-800 backdrop-blur-md bg-opacity-95 shadow-sm">
        <div className="mx-auto max-w-6xl h-full px-6 flex items-center justify-between">
          
          {/* Brand Logo Identity */}
          <Link href="/properties" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 overflow-hidden rounded bg-white p-0.5 flex items-center justify-center transition-transform group-hover:scale-105">
              <Image 
                src="/logo.jpg" 
                alt="Lavishnest Realty Logo"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-black text-sm uppercase tracking-widest text-white">
              Lavishnest <span className="text-sky-400 font-light group-hover:text-sky-300 transition-colors">Realty</span>
            </span>
          </Link>

          {/* Central Nav Pages Layout */}
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-300">
            <Link href="/properties" className="hover:text-sky-400 transition-colors">
              Marketplace
            </Link>
            <Link href="/about" className="hover:text-sky-400 transition-colors">
              About Us
            </Link>
            <Link href="/owner" className="hover:text-sky-400 transition-colors">
              List Property
            </Link>
            <Link href="/agent" className="hover:text-sky-400 transition-colors">
              Agent Portal
            </Link>
          </div>

          {/* Right Side Alignments: Login & Call to Actions */}
          <div className="flex items-center gap-5">
            <Link 
              href="/login" 
              className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <svg 
                className="w-4 h-4 text-sky-400" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              Login
            </Link>

            <Link 
              href="/owner" 
              className="hidden sm:inline-block bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-wider hover:from-sky-400 hover:to-cyan-400 shadow-md shadow-sky-900/20 transition-all duration-200"
            >
              List Property
            </Link>
          </div>

        </div>
      </nav>
    </>
  )
}