import React from 'react'
import { createClient } from '../../../utils/supabase/server'
import { createListing } from './actions'
import { logout } from '../../auth-actions'
import AddListingForm from '@/components/AddListingForm';
import Link from 'next/link';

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
  // Link points to item.id
  <Link 
    key={item.id} 
    href={`/owner/edit/${item.id}`} 
    className="block transition-opacity hover:opacity-80"
  >
    {/* Corrected the reference from 'property' to 'item' */}
    <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      <h3 className="font-bold text-zinc-900 text-lg">{item.title}</h3>
      
      {/* Existing card content */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-2">
        <div>
          <p className="text-sm text-zinc-500">{item.location}</p>
          <div className="flex gap-2 mt-2">
            <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800 capitalize">
              {item.status} • {item.property_type?.replace(/_/g, ' ')}
            </span>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xl font-bold text-emerald-600">₱{Number(item.price).toLocaleString()}</p>
          <span className={`px-2 py-1 rounded text-xs ${
            item.approval_status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {item.approval_status.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  </Link>
))}
              </div>
            )}
          </div>


        </div>
      </div>
    </div>
  )
}