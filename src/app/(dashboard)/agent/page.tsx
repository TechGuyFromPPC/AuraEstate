import React from 'react'
import { createClient } from '../../../utils/supabase/server'
import { logMarketingActivity } from './actions'

async function getPremiumListings() {
  const supabase = await createClient()

  // Fetch listings signed up for premium tier marketing workflows
  const { data: listings } = await supabase
    .from('listings')
    .select('*, marketing_logs(*)')
    .eq('tier', 'subscription')
    .eq('approval_status', 'approved')
    .order('created_at', { ascending: false })

  return listings || []
}

export default async function AgentWorkspace() {
  const premiumListings = await getPremiumListings()

  return (
    <div className="min-h-screen bg-zinc-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-10">
        
        {/* Header Section */}
        <div className="border-b border-zinc-200 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Agent Marketing Workspace</h1>
          <p className="text-zinc-500 mt-1">Manage promotion timelines and track physical site-visit coordination tasks.</p>
        </div>

        {/* Premium Queues Grid */}
        <div className="grid grid-cols-1 gap-8">
          {premiumListings.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-12 text-center text-zinc-500">
              No active premium marketing listings currently assigned.
            </div>
          ) : (
            premiumListings.map((listing: any) => (
              <div key={listing.id} className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                
                {/* Column 1: Property Focus Context */}
                <div className="space-y-2 border-b md:border-b-0 md:border-r border-zinc-100 pb-4 md:pb-0 md:pr-6">
                  <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800 border border-amber-200">
                    ★ Premium Assignment
                  </span>
                  <h3 className="font-bold text-zinc-900 text-xl pt-1">{listing.title}</h3>
                  <p className="text-sm text-zinc-500">📍 {listing.location}</p>
                  <p className="text-xl font-extrabold text-emerald-600 pt-2">₱{Number(listing.price).toLocaleString()}</p>
                </div>

                {/* Column 2: Log History Tracking */}
                <div className="space-y-3 md:col-span-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Marketing Activity Timeline</h4>
                  
                  {!listing.marketing_logs || listing.marketing_logs.length === 0 ? (
                    <p className="text-xs italic text-zinc-400">No promotion logs recorded yet for this entry.</p>
                  ) : (
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {listing.marketing_logs.map((log: any) => (
                        <div key={log.id} className="rounded bg-zinc-50 p-2 text-xs text-zinc-700 border border-zinc-100">
                          <p className="font-medium">{log.notes}</p>
                          <span className="text-[10px] text-zinc-400 block mt-1">
                            {new Date(log.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Column 3: Quick Action Logging */}
                <div className="flex flex-col justify-between bg-zinc-50/50 p-4 rounded-lg border border-zinc-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Log Latest Update</h4>
                  
                  <form action={async (formData: FormData) => {
                    'use server'
                    const note = formData.get('log_note') as string
                    await logMarketingActivity(listing.id, note)
                  }} className="space-y-2">
                    <input 
                      name="log_note" 
                      type="text" 
                      required 
                      placeholder="e.g., Completed drone shoot; high-res gallery updated."
                      className="block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                    <button type="submit" className="w-full rounded bg-zinc-900 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition-colors">
                      Append to Log Timeline
                    </button>
                  </form>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}