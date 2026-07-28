import { createClient } from "@/utils/supabase/server";
import Image from 'next/image';
import { MapPin, CheckCircle, Mail, Star, Award, MessageCircle, User } from 'lucide-react';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function OwnerPublicProfilePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // 1. Fetch the profile details from the 'profiles' table
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single();

  if (profileError || !profile) {
    notFound();
  }

  // 2. Fetch properties listed by this specific owner ID safely
  const { data: listings, error: listingsError } = await supabase
    .from('listings')
    .select('*')
    .eq('owner_id', id)
    .order('created_at', { ascending: false });

  if (listingsError) {
    console.error("Error fetching listings for owner:", listingsError);
  }

  const profileName = profile.full_name || 'Partner Profile';
  const profileImage = profile.avatar_url || profile.image_url;

  return (
    <main className="min-h-screen bg-slate-100/60 pb-20">
      {/* --- TOP HERO SECTION: Introduction Left, Photo Right --- */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12 grid md:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Name, Intro & Socials */}
        <div className="md:col-span-7 space-y-6 text-left">
          <span className="text-xs font-bold tracking-widest uppercase text-slate-500">
            WELCOME TO MY PROFILE
          </span>
          
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 font-serif">
              {profileName}
            </h1>
            <div className="flex items-center gap-2 pt-1">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 capitalize">
                <CheckCircle size={12} /> Verified {profile.role || 'Partner'}
              </span>
            </div>
          </div>

          <p className="text-slate-600 text-base leading-relaxed max-w-xl">
            Explore exclusive properties managed directly under {profileName}&apos;s account. Offering professional service, verified documentation, and personalized options to help you secure your next investment.
          </p>

          {/* Custom Stats Badge Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#19a194]/10 text-[#19a194] rounded-lg">
                <Award size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Properties Listed</p>
                <p className="text-sm font-black text-slate-900">{listings?.length || 0}</p>
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
                <Star size={18} className="fill-amber-500" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Client Rating</p>
                <p className="text-sm font-black text-slate-900">5/5 <span className="text-[10px] font-normal text-slate-500">(10 reviews)</span></p>
              </div>
            </div>
          </div>

          {/* Contact & Social Links */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Mail size={14} className="text-[#19a194]" />
              <a href={`mailto:${profile.email || 'support@example.com'}`} className="hover:text-[#19a194] transition">
                {profile.email || 'Contact via marketplace'}
              </a>
            </div>

           <div className="flex items-center gap-2 pt-1">
              {/* Facebook */}
              <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-[#19a194] hover:border-[#19a194] shadow-sm transition">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </Link>
              {/* Instagram */}
              <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-[#19a194] hover:border-[#19a194] shadow-sm transition">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </Link>
              {/* LinkedIn */}
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-[#19a194] hover:border-[#19a194] shadow-sm transition">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </Link>
              {/* WhatsApp */}
              <Link href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-emerald-600 hover:border-emerald-600 shadow-sm transition">
                <MessageCircle size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Styled Photo Frame */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm aspect-[4/5] bg-white p-3 rounded-2xl shadow-xl border border-slate-200/80 rotate-1 hover:rotate-0 transition duration-300">
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-200 flex items-center justify-center">
              {profileImage ? (
                <Image 
                  src={profileImage} 
                  alt={profileName} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
                  <User size={48} />
                  <span className="text-xs font-bold">{profileName}</span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* --- BOTTOM SECTION: Listings Grid Underneath --- */}
      <div className="max-w-6xl mx-auto px-6 space-y-6 pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900 font-serif">
            Properties Listed By {profileName}
          </h2>
        </div>

        {!listings || listings.length === 0 ? (
          <div className="bg-white p-16 rounded-2xl border border-slate-200 text-center space-y-3 shadow-sm">
            <p className="text-sm text-slate-500">No properties currently listed under this profile.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((prop) => (
              <Link 
                key={prop.id} 
                href={`/property/${prop.id}`}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-[#19a194] transition flex flex-col group block"
              >
                <div className="h-56 bg-slate-100 relative overflow-hidden">
                  {prop.image_url ? (
                    <Image 
                      src={prop.image_url} 
                      alt={prop.title || 'Property'} 
                      fill 
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition duration-500" 
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-400 text-xs font-medium">
                      No Image Available
                    </div>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2.5 py-1 rounded-md text-slate-700 shadow-sm uppercase tracking-wider">
                    {prop.property_type}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-slate-900 text-lg leading-snug group-hover:text-[#19a194] transition">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin size={12} /> {prop.location}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Asking Price</p>
                      <p className="text-lg font-black text-[#19a194]">₱{Number(prop.price).toLocaleString()}</p>
                    </div>
                    <span className={`text-[10px] px-3 py-1 rounded-full font-semibold capitalize ${
                      prop.approval_status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {prop.approval_status}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}