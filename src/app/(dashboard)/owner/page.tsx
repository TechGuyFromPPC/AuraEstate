import React from 'react'
import { createClient } from '../../../utils/supabase/server'
import { createListing } from './actions'
import { logout } from '../../auth-actions'
import AddListingForm from '@/components/AddListingForm';

// Separate data fetching function to keep the component signature pure
async function getOwnerListings() {

  
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  console.log("Current User ID:", user?.id); // Check if this is defined

  const { data, error } = await supabase
 .from('listings')
  .select('*')
  .eq('owner_id', user?.id || '')
  .order('created_at', { ascending: false });

  console.log("Fetch Error:", error); // Check for errors
  console.log("Fetched Data:", data); // Check if data is actually coming back
  console.log("Listings found for user:", user?.id, data);

  return data || [];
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
            
         <div className="h-fit">
  <AddListingForm />
</div>
          </div>

        </div>
      </div>
    </div>
  )
}