"use client"

import React from 'react'
import Link from 'next/link'


export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-900 mt-auto">
      
      {/* 1. Lead Capture Form Section (Inspired by image_82efa2.png) */}
      <div className="mx-auto max-w-4xl px-6 pt-16 pb-12 text-center border-b border-zinc-900">
        <h3 className="text-sm font-black uppercase tracking-widest text-sky-400">Speak to a Property Expert</h3>
        <p className="text-zinc-400 text-xs mt-1 mb-8">Connect with Aura Estate advisors for personalized real estate advice</p>
        
        <form className="max-w-2xl mx-auto space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="First Name*" 
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500 transition-colors" 
              required 
            />
            <input 
              type="text" 
              placeholder="Last Name*" 
              suppressHydrationWarning={true} // Add this linegi
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500 transition-colors" 
              required 
            />
          </div>
          
          <input 
            type="email" 
            placeholder="Your email address*" 
            className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500 transition-colors" 
            required 
          />
          
          <div className="grid grid-cols-3 gap-4">
            <select className="col-span-1 bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-xs text-zinc-400 focus:outline-none focus:border-sky-500 transition-colors">
              <option>Philippines</option>
            </select>
            <input 
              type="tel" 
              placeholder="+63" 
              className="col-span-2 w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500 transition-colors" 
              required 
            />
          </div>

          <div className="text-center pt-4">
            <button 
              type="submit" 
              className="bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs uppercase tracking-widest px-8 py-3 rounded transition-all shadow-md shadow-sky-500/10"
            >
              Request A Call
            </button>
          </div>
        </form>

        {/* Social Signals */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Connect With Us</span>
          <div className="flex items-center gap-6 text-zinc-400 text-lg">
            <a href="#" className="hover:text-white transition-colors">📘</a>
            <a href="#" className="hover:text-white transition-colors">📸</a>
            <a href="#" className="hover:text-white transition-colors">📺</a>
          </div>
        </div>
      </div>

      {/* 2. Structured Link Directories Column Layout */}
      <div className="mx-auto max-w-6xl px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-left">
        
        {/* Col 1: Navigation */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-black uppercase tracking-widest text-zinc-400">Navigation</h4>
          <ul className="space-y-2 text-xs text-zinc-500 font-medium">
            <li><Link href="/properties" className="hover:text-white transition-colors">Marketplace</Link></li>
            <li><Link href="/owner" className="hover:text-white transition-colors">List My Property</Link></li>
            <li><Link href="/agent" className="hover:text-white transition-colors">Agent Portal</Link></li>
            <li><Link href="/admin" className="hover:text-white transition-colors">Admin Panel</Link></li>
          </ul>
        </div>

        {/* Col 2: Key Locations */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-black uppercase tracking-widest text-zinc-400">Key Locations</h4>
          <ul className="space-y-2 text-xs text-zinc-500 font-medium">
            <li><span className="text-zinc-500 cursor-default">Puerto Princesa</span></li>
            <li><span className="text-zinc-500 cursor-default">Swaying Palms Resort</span></li>
            <li><span className="text-zinc-500 cursor-default">Philippines Core</span></li>
          </ul>
        </div>

        {/* Col 3: Information */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-black uppercase tracking-widest text-zinc-400">Information</h4>
          <ul className="space-y-2 text-xs text-zinc-500 font-medium">
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Sitemap</a></li>
          </ul>
        </div>

        {/* Col 4: Contact */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-black uppercase tracking-widest text-zinc-400">Get In Touch</h4>
          <ul className="space-y-2 text-xs text-zinc-500 font-medium">
            <li className="flex items-center gap-2">
              <span>✉️</span> info@auraestate realty.com
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span> +63 917 111 5788
            </li>
          </ul>
        </div>

      </div>

      {/* 3. Copyright bar */}
      <div className="bg-zinc-950 border-t border-zinc-900/60 py-6 text-center text-[10px] text-zinc-600 font-medium">
        Copyright © 2026 Aura Estate Group. All rights reserved.
      </div>

    </footer>
  )
}