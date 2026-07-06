import React from 'react'
import { createClient } from '../../../utils/supabase/server'
import { createListing } from './actions'
import { logout } from '../../auth-actions'

// Separate data fetching function to keep the component signature pure
async function getOwnerListings() {
  const supabase = await createClient()
  
  // Get current session data
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch only this owner's listings from the database
  const { data: listings } = await supabase
    .from('listings')
    .select('*')
    .eq('owner_id', user?.id || '')
    .order('created_at', { ascending: false })

  return listings || []
}


// Strictly defined React Functional Component exported as default
export default async function OwnerDashboard() {
  const listings = await getOwnerListings()

  return (
    <div className="min-h-screen bg-zinc-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-zinc-200 pb-5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Owner Dashboard</h1>
            <p className="text-zinc-500 mt-1">Manage your properties and list new real estate offerings.</p>
          </div>
        </div>

<div>
      <h1>Dashboard</h1>
      <form action={logout}>
        <button type="submit" className="text-red-500">Log Out</button>
      </form>
    </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          
          {/* Left Columns: Current Properties List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-zinc-800">Your Property Listings</h2>
            
            {listings.length === 0 ? (
              <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-12 text-center text-zinc-500">
                You haven't added any listings yet. Fill out the form to create your first property slot.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {listings.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center rounded-lg border border-zinc-200 bg-white p-5 shadow-sm gap-4">
                    <div>
                      <h3 className="font-bold text-zinc-900 text-lg">{item.title}</h3>
                      <p className="text-sm text-zinc-500 mt-0.5">{item.location}</p>
                      <div className="flex gap-2 mt-2">
                        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800 capitalize">
                          {item.status} • {item.property_type?.replace(/_/g, ' ')}
                        </span>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                          item.tier === 'subscription' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-800'
                        }`}>
                          {item.tier === 'subscription' ? '★ Premium Marketing' : 'Free Tier'}
                        </span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right w-full sm:w-auto border-t sm:border-0 pt-3 sm:pt-0">
                      <p className="text-xl font-bold text-emerald-600">₱{Number(item.price).toLocaleString()}</p>
                      <span className={`mt-1 inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border ${
                        item.approval_status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        item.approval_status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {item.approval_status === 'pending' ? 'Pending Verification' : item.approval_status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Add New Property Form */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm h-fit">
            <h2 className="text-xl font-semibold text-zinc-800 mb-4">List a New Property</h2>
            
            <form action={createListing} className="space-y-4">
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Property Title</label>
                <input name="title" type="text" required className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" placeholder="e.g., 500sqm Commercial Lot near Highway" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Price (PHP)</label>
                  <input name="price" type="number" required className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" placeholder="2500000" />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Location</label>
                  <input name="location" type="text" required className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" placeholder="e.g., San Jose, Puerto Princesa" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Property Type</label>
                  <select name="property_type" className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm bg-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
                    <option value="lot">Lot Only</option>
                    <option value="house_and_lot">House & Lot</option>
                    <option value="commercial">Commercial Space</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Transaction Type</label>
                  <select name="status" className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm bg-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
                    <option value="sell">For Sale</option>
                    <option value="lease">For Lease</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Description</label>
                <textarea name="description" rows={3} className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" placeholder="Describe accessibility, landmarks nearby..."></textarea>
              </div>

              <div className="border-t border-zinc-200 pt-4">
                <label className="text-sm font-semibold text-zinc-800">Select Marketing Package</label>
                <div className="mt-2 space-y-2">
                  <label className="flex items-start gap-3 rounded-lg border border-zinc-200 p-3 hover:bg-zinc-50 cursor-pointer">
                    <input type="radio" name="tier" value="free" defaultChecked className="mt-1 text-emerald-600 focus:ring-emerald-500" />
                    <div>
                      <p className="text-sm font-medium text-zinc-900">Standard (Free)</p>
                      <p className="text-xs text-zinc-500">Lists your property safely on our public catalog.</p>
                    </div>
                  </label>
                  
                  <label className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/50 p-3 hover:bg-amber-50 cursor-pointer">
                    <input type="radio" name="tier" value="subscription" className="mt-1 text-amber-600 focus:ring-amber-500" />
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 text-amber-900">★ Premium Marketing</p>
                      <p className="text-xs text-amber-700">Unlocks professional marketing workflows handled directly by Lavishnest agents.</p>
                    </div>
                  </label>
                </div>
              </div>

              <button type="submit" className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 shadow transition-colors">
                Submit Property for Review
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}