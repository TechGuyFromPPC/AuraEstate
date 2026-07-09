import React from 'react'
import Image from 'next/image'
import { createClient } from '../../utils/supabase/server'
import SearchFilters from './properties/search-filters'
import Link from 'next/link';

interface PageProps {
  searchParams: Promise<{
    type?: string
    location?: string
    maxPrice?: string
  }>
}

async function getFilteredCatalog(filters: { type?: string; location?: string; maxPrice?: string }) {
  const supabase = await createClient()

  const { data, error } = await supabase.from('listings').select('*');
  console.log("Localhost Fetch Error:", error);
  console.log("Localhost Fetch Data:", data);

  // Always enforce only displaying approved listings publicly
  let query = supabase
    .from('listings')
    .select('*')
    .eq('approval_status', 'approved')

  if (filters.type) {
    query = query.eq('property_type', filters.type)
  }

  if (filters.location) {
    query = query.ilike('location', `%${filters.location}%`)
  }

  if (filters.maxPrice) {
    query = query.lte('price', Number(filters.maxPrice))
  }

  // Push premium subscribed items up first, then sort by newest entries
  query = query
    .order('tier', { ascending: false })
    .order('created_at', { ascending: false })

  const { data: listings } = await query
  return listings || []
}

export default async function PublicCatalog({ searchParams }: PageProps) {
  const resolvedParams = await searchParams
  const listings = await getFilteredCatalog(resolvedParams)

  

  return (
    
    <div className="min-h-screen">
      
      {/* Premium Hero Wrapper with Luxury Unsplash Real Estate Background */}
      <div className="relative min-h-[60vh] flex flex-col items-center justify-center pt-24 pb-36 px-6 overflow-hidden bg-zinc-950">
        
        {/* Unsplash Background Asset Image */}
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury Architecture Background"
          fill
          priority
          className="object-cover object-center pointer-events-none select-none transform scale-105"
        />

        {/* High-Contrast Vignette Dark Overlay to keep typography readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/75 to-zinc-950/40 z-10" />
        
        {/* Hero Content Elements */}
        <div className="relative z-20 mx-auto max-w-5xl text-center space-y-4">
          <span className="text-xs font-bold tracking-widest text-sky-400 uppercase bg-sky-950/50 px-3 py-1 rounded-full border border-sky-800/30">
            Premium Real Estate Solutions
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight text-white drop-shadow-md">
            Invest in Your Future. <br />
            Find Your Ideal Property Investment.
          </h1>
          <p className="text-zinc-200 text-sm md:text-base max-w-xl mx-auto font-medium drop-shadow">
            Browse verified real estate opportunities, premium land lots, and residential options.
          </p>
        </div>
      </div>

      {/* Floating Filter Hub Section */}
      <div className="relative -mt-20 px-6 z-30 max-w-5xl mx-auto">
        <SearchFilters />
      </div>

      {/* Listings Display Layout */}
      <div className="mx-auto max-w-5xl px-6 py-16 relative z-20">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-8">
          <h2 className="text-lg font-bold text-zinc-900 uppercase tracking-wide">Available Properties</h2>
          <span className="text-xs text-zinc-500 font-medium">{listings.length} properties matching your criteria</span>
        </div>

        {listings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 p-16 text-center text-zinc-500">
            No properties found matching those specific requirements. Try adjusting your price ceiling or broadening your location query.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           
           
           {/* START: The map function starts here */}
{listings.map((property) => (
  <Link key={property.id} href={`/properties/${property.id}`} className="block">
    <div className="group relative flex flex-col rounded-xl border border-zinc-100 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">

                {/* Updated Image Rendering Logic */}

{/* Updated Image Rendering Logic */}
<div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
  {(() => {
    // 1. Try to get the image from image_url (string) OR the first item in the images array
    const imageUrl = property.image_url || (property.images && property.images[0]);
    
    // 2. If we found a URL, display it. Otherwise, show the preview.
    return imageUrl ? (
      <Image 
        src={imageUrl} 
        alt={property.title} 
        fill 
        className="object-cover group-hover:scale-105 transition-transform duration-500" 
      />
    ) : (
      <div className="flex h-full items-center justify-center text-zinc-400 text-xs">
        📸 Gallery Preview
      </div>
    );
  })()}

  {/* Badges remain unchanged */}
  {property.tier === 'subscription' && (
    <span className="absolute top-3 left-3 z-10 bg-zinc-900/90 backdrop-blur-md text-[10px] font-bold text-amber-400 uppercase px-2.5 py-1 rounded shadow">
      ★ Premium Featured
    </span>
  )}
  
  <span className="absolute bottom-3 right-3 z-10 bg-white/90 backdrop-blur-md text-[10px] font-bold text-zinc-800 uppercase px-2 py-0.5 rounded shadow">
    {property.status === 'sell' ? 'For Sale' : 'Lease'}
  </span>
</div>
                {/* Content Block */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                      {property.property_type?.replace(/_/g, ' ')}
                    </span>
                    <h3 className="font-bold text-zinc-900 text-lg group-hover:text-zinc-700 line-clamp-1 transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                      📍 {property.location}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Price</p>
                      <p className="text-xl font-black text-zinc-950">₱{Number(property.price).toLocaleString()}</p>
                    </div>
                    <button className="text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-lg transition-colors shadow-sm">
                      View Details
                    </button>
                  </div>
                </div>

            </div>
  </Link>
))}
            
          </div>
        )}
      </div>

    </div>
  )
}