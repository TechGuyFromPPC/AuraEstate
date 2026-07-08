"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function MobileMenu({ user }: { user: any }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Hamburger Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="text-white p-2 focus:outline-none"
        aria-label="Toggle Menu"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
        )}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-slate-900 border-b border-slate-800 p-6 flex flex-col gap-6 text-xs font-bold uppercase tracking-widest text-slate-300 shadow-xl z-50">
          <Link href="/properties" onClick={() => setIsOpen(false)}>Marketplace</Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link href="/owner" onClick={() => setIsOpen(false)}>List Property</Link>
          <Link href="/agent" onClick={() => setIsOpen(false)}>Agent Portal</Link>
          <hr className="border-slate-800" />
          <Link href={user ? "/profile" : "/login"} className="text-sky-400" onClick={() => setIsOpen(false)}>
            {user ? "Check Profile" : "Login"}
          </Link>
        </div>
      )}
    </div>
  );
}