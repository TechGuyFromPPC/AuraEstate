'use client'

import React, { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function SearchFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Initialize filter states from existing URL parameters if available
  const [type, setType] = useState(searchParams.get('type') || '')
  const [location, setLocation] = useState(searchParams.get('location') || '')
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 50000000)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (type) params.set('type', type)
    if (location) params.set('location', location)
    if (maxPrice && maxPrice < 50000000) params.set('maxPrice', maxPrice.toString())

    router.push(`/properties?${params.toString()}`)
  }

  const handleClear = () => {
    setType('')
    setLocation('')
    setMaxPrice(50000000)
    router.push('/properties')
  }

  return (
    <form onSubmit={handleSearch} className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-zinc-100 p-6 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        
        {/* Property Type Choice */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Property Type</label>
          <select 
            value={type} 
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm bg-zinc-50 focus:bg-white focus:border-zinc-900 focus:outline-none transition-all"
          >
            <option value="">Any Type</option>
  <optgroup label="Residential">
    <option value="house_and_lot">House & Lot</option>
    <option value="condominium">Condominiums</option>
  </optgroup>
  <optgroup label="Land & Development">
    <option value="raw_land">Raw Land / Lot</option>
    <option value="beachfront">Beachfront Property</option>
    <option value="preselling">Pre-Selling / Development</option>
    <option value="for_assume">For Assume</option>
  </optgroup>
  <optgroup label="Commercial & Services">
    <option value="commercial">Commercial Space</option>
    <option value="construction">Construction</option>
  </optgroup>
          </select>
        </div>

        {/* Location Text Search */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Target Location</label>
          <input 
            type="text" 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., San Jose, Puerto Princesa"
            className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm bg-zinc-50 focus:bg-white focus:border-zinc-900 focus:outline-none transition-all"
          />
        </div>

        {/* Interactive Price Range Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Max Budget</label>
            <span className="text-sm font-bold text-zinc-900">
              {maxPrice >= 50000000 ? 'No Limit' : `₱${maxPrice.toLocaleString()}`}
            </span>
          </div>
          <div className="pt-2">
            <input 
              type="range" 
              min={500000} 
              max={50000000} 
              step={500000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-900 focus:outline-none"
            />
            <div className="flex justify-between text-[10px] text-zinc-400 mt-1 font-medium">
              <span>₱500K</span>
              <span>₱25M</span>
              <span>₱50M+</span>
            </div>
          </div>
        </div>

      </div>

      {/* Action Triggers */}
      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-zinc-100">
        <button 
          type="button" 
          onClick={handleClear}
          className="px-5 py-2.5 rounded-lg text-sm font-medium text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 transition-colors"
        >
          Reset Filters
        </button>
        <button 
          type="submit" 
          className="px-8 py-2.5 rounded-lg bg-zinc-900 text-sm font-bold text-white hover:bg-zinc-800 shadow-md transition-colors"
        >
          Search Marketplace
        </button>
      </div>
    </form>
  )
}