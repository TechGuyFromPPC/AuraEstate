import { createClient } from '@/utils/supabase/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { MapPin, Bed, Bath, Square, ShieldCheck, User, Mail, Phone, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PropertyDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // 1. Fetch the property details
  const { data: property, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !property) {
    console.error("Property Detail Fetch Error:", error);
    notFound();
  }

  // 2. Fetch the assigned owner profile separately if owner_id exists
  let ownerProfile = null;
  if (property.owner_id) {
    const { data: profileData } = await supabase
      .from('profiles')
      .select('id, full_name, email, phone_number, role')
      .eq('id', property.owner_id)
      .single();
    
    ownerProfile = profileData;
  }

  // Fallback image handling
  const heroImage = property.image_url || (property.images && property.images[0]) || '/placeholder.jpg';

  // Extract owner details precisely from the joined profile
  const ownerName = ownerProfile?.full_name || property.owner_name || 'Verified Property Owner';
  const ownerEmail = ownerProfile?.email || property.owner_email;
  const ownerPhone = ownerProfile?.phone_number || property.owner_phone;
  const ownerId = ownerProfile?.id || property.owner_id;

  const propertyDisplayName = property.title || property.name || property.property_type || 'Untitled Property';

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Back Navigation */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Marketplace
        </Link>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Visuals & Description */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Hero Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200">
              <Image 
                src={heroImage} 
                alt={propertyDisplayName} 
                fill 
                priority
                className="object-cover" 
              />
              <span className="absolute top-4 left-4 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-md shadow-sm uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck size={14} /> Verified Asset
              </span>
            </div>

            {/* Title & Location Section */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-[#4f46e5] uppercase tracking-wider block">
                {property.property_type?.replace(/_/g, ' ') || 'Real Estate Asset'}
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                {propertyDisplayName}
              </h1>
              <p className="text-sm text-slate-500 flex items-center gap-1.5 font-medium">
                <MapPin size={16} className="text-[#4f46e5]" /> {property.location || 'Location specified upon inquiry'}
              </p>
            </div>

            {/* Property Key Metrics Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-sm space-y-1">
                <div className="text-slate-400 flex justify-center"><Bed size={20} /></div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Bedrooms</p>
                <p className="font-black text-slate-900 text-base">{property.bedrooms ?? '—'}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-sm space-y-1">
                <div className="text-slate-400 flex justify-center"><Bath size={20} /></div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Bathrooms</p>
                <p className="font-black text-slate-900 text-base">{property.bathrooms ?? '—'}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-sm space-y-1">
                <div className="text-slate-400 flex justify-center"><Square size={20} /></div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Area (sqm)</p>
                <p className="font-black text-slate-900 text-base">{property.area ? `${property.area} sqm` : '—'}</p>
              </div>
            </div>

            {/* About This Property */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h2 className="font-bold text-slate-900 text-lg">About this property</h2>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {property.description || property.about || 'No detailed description available for this investment property.'}
              </p>
            </div>

           {/* Owner Profile Section with Link to Owner Profile Page */}
<div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
  <div className="flex items-center justify-between">
    <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
      <User size={18} className="text-[#4f46e5]" /> Property Owner & Representative
    </h2>
{ownerId && (
  <Link 
    href={`/owner/${ownerId}`}
    className="text-xs font-bold text-[#4f46e5] hover:underline"
  >
    View Profile
  </Link>
)}
  </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="w-12 h-12 rounded-full bg-[#4f46e5]/10 text-[#4f46e5] border border-[#4f46e5]/20 flex items-center justify-center font-black text-lg">
                  {ownerName.charAt(0).toUpperCase()}
                </div>
                <div className="space-y-0.5">
                  <h3 className="font-bold text-slate-900 text-base">
                    {ownerName}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">Verified Property Owner</p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600">
                    {ownerEmail && (
                      <span className="flex items-center gap-1"><Mail size={12} className="text-slate-400" /> {ownerEmail}</span>
                    )}
                    {ownerPhone && (
                      <span className="flex items-center gap-1"><Phone size={12} className="text-slate-400" /> {ownerPhone}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Pricing & Inquiry Form */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 sticky top-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Listed Investment Price</p>
                <p className="text-3xl font-black text-[#4f46e5] mt-1">
                  ₱{Number(property.price || 0).toLocaleString()}
                </p>
              </div>

              <hr className="border-slate-100" />

              <div className="space-y-4">
                <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">Send an Inquiry</p>
                
                <form className="space-y-3">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]/20 focus:border-[#4f46e5]"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]/20 focus:border-[#4f46e5]"
                    />
                  </div>
                  <div>
                    <textarea 
                      rows={3}
                      placeholder="I am interested in this property..." 
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]/20 focus:border-[#4f46e5]"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 rounded-xl transition shadow-sm"
                  >
                    Send Email Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}