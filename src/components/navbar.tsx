import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/utils/supabase/server'
import MobileMenu from './MobileMenu' // Import the new component

export default async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-900 text-white z-50 border-b border-slate-800 backdrop-blur-md bg-opacity-95 shadow-sm">
      <div className="mx-auto max-w-6xl h-full px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/properties" className="flex items-center gap-3">
          <div className="relative w-9 h-9 overflow-hidden rounded bg-white p-0.5">
            <Image src="/logo.jpg" alt="Logo" width={36} height={36} className="object-contain" priority />
          </div>
          <span className="font-black text-sm uppercase tracking-widest">Lavishnest <span className="text-sky-400">Realty</span></span>
        </Link>

<div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-300">
  <Link href="/properties" className="hover:text-sky-400">Marketplace</Link>
  <Link href="/about" className="hover:text-sky-400">About Us</Link>
   <Link href="/owner" className="hover:text-sky-400">My Listings</Link>
  <Link href="/agent" className="hover:text-sky-400">Agent Portal</Link>
  
<Link 
  href="/services" 
  className="text-amber-500 hover:text-amber-600 font-bold transition-colors"
>
  Other Services
</Link> 
  <Link 
    href="/owner/new" 
    className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-full text-xs font-bold uppercase transition-all"
  >
    List Property
  </Link>
</div>

        {/* Mobile Toggle & Auth Links */}
        <div className="flex items-center gap-5">
          <Link href={user ? "/profile" : "/login"} className="hidden sm:flex text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white items-center gap-1.5">
            {user ? "Profile" : "Login"}
          </Link>
          
       


          {/* This is the new component */}
          <MobileMenu user={user} />
        </div>
      </div>
    </nav>
  )
}