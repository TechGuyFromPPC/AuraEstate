import React from 'react'
import { createClient } from '../../../utils/supabase/server'
import { updateListingStatus } from './actions'

async function getAllListings() {
  const supabase = await createClient()

  const { data: listings } = await supabase
    .from('listings')
    .select('*, profiles(full_name, phone_number)')
    .order('approval_status', { ascending: false }) // Pushes 'pending' items towards view focus
    .order('created_at', { ascending: false })

  return listings || []
}

export default async function AdminDashboard() {
  const listings = await getAllListings()

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Header */}
        <div className="border-b border-zinc-200 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Admin Approvals Portal</h1>
          <p className="text-zinc-500 mt-1">Review incoming real estate entries and verify owner submissions.</p>
        </div>

        {/* Listings Queue */}
        <div className="space-y-4">
          {listings.length === 0 ? (
            <div className="rounded-lg border border-zinc-200 bg-white p-12 text-center text-zinc-500">
              No listings found in the system database.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {listings.map((item: any) => (
                <div key={item.id} className="flex flex-col md:flex-row justify-between items-start md:items-center rounded-xl border border-zinc-200 bg-white p-6 shadow-sm gap-6">
                  
                  {/* Property Details */}
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-zinc-900 text-xl">{item.title}</h3>
                      <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border ${
                        item.approval_status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        item.approval_status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {item.approval_status === 'pending' ? 'Pending Review' : item.approval_status}
                      </span>
                    </div>

                    <p className="text-zinc-600 text-sm max-w-2xl">{item.description || 'No description provided.'}</p>
                    
                    <div className="text-xs text-zinc-500 space-y-1">
                      <p>📍 <strong>Location:</strong> {item.location}</p>
                      <p>👤 <strong>Submitted By:</strong> {item.profiles?.full_name || 'Unknown Owner'} ({item.profiles?.phone_number || 'No Phone'})</p>
                    </div>
                  </div>

                  {/* Pricing and Review Controls */}
                  <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between w-full md:w-auto border-t md:border-0 pt-4 md:pt-0 gap-4">
                    <div className="md:text-right">
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">Listed Price</p>
                      <p className="text-2xl font-black text-zinc-900">₱{Number(item.price).toLocaleString()}</p>
                    </div>

                    {item.approval_status === 'pending' && (
                      <div className="flex gap-2 w-full sm:w-auto">
                        <form action={async () => {
                          'use server'
                          await updateListingStatus(item.id, 'rejected')
                        }}>
                          <button type="submit" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors">
                            Reject
                          </button>
                        </form>

                        <form action={async () => {
                          'use server'
                          await updateListingStatus(item.id, 'approved')
                        }}>
                          <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 shadow-sm transition-colors">
                            Approve Listing
                          </button>
                        </form>
                      </div>
                    )}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}