import React from 'react'
import { createClient } from '../../../utils/supabase/server'
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, Building2, Plus, TrendingUp, CheckCircle2 } from 'lucide-react';

async function getOwnerListings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('owner_id', user?.id || '')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Fetch Error:", error);
  }

  return data || [];
}

export default async function OwnerDashboard() {
  const listings = await getOwnerListings();

  // Calculate quick metrics for a professional executive summary
  const totalListings = listings.length;
  const approvedListings = listings.filter(item => item.approval_status === 'approved').length;
  const totalPortfolioValue = listings.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <main className="min-h-screen bg-slate-50/70 p-6 md:p-12">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200/80 pb-6 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#19a194]">Partner Portal</span>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 mt-1">Owner Dashboard</h1>
            <p className="text-slate-500 text-sm mt-0.5">Manage your real estate portfolio, track approval statuses, and boost visibility.</p>
          </div>
          
         <Link 
  href="/owner/new" 
  className="inline-flex items-center justify-center gap-2 bg-[#19a194] hover:bg-[#148378] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition shadow-sm"
>
  <Plus size={16} /> Add New Listing
</Link>
        </div>

        {/* --- Metric Summary Cards --- */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-[#19a194]/10 text-[#19a194] rounded-xl">
              <Building2 size={20} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Listings</p>
              <p className="text-xl font-black text-slate-900">{totalListings}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-xl">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Approved Assets</p>
              <p className="text-xl font-black text-slate-900">{approvedListings}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-600 rounded-xl">
              <TrendingUp size={20} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Portfolio Value</p>
              <p className="text-xl font-black text-slate-900">₱{totalPortfolioValue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* --- Main Content Grid --- */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* Left Columns: Property Listings Feed */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Your Property Portfolio</h2>
              <span className="text-xs font-semibold text-slate-400">{listings.length} item{listings.length === 1 ? '' : 's'}</span>
            </div>
            
            {listings.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-16 text-center space-y-4">
                <Building2 size={40} className="mx-auto text-slate-300" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-700">No properties listed yet</p>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">Get started by creating your first property slot to showcase your real estate assets on the marketplace.</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {listings.map((item) => (
                  <Link 
                    key={item.id} 
                    href={`/owner/edit/${item.id}`} 
                    className="block bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-[#19a194] hover:shadow-md transition group"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-[#19a194] uppercase tracking-wider">
                          {item.property_type?.replace(/_/g, ' ')}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base group-hover:text-[#19a194] transition">{item.title}</h3>
                        <p className="text-xs text-slate-500">{item.location}</p>
                      </div>
                      
                      <div className="text-left sm:text-right space-y-1.5 w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                        <p className="text-lg font-black text-slate-900">₱{Number(item.price).toLocaleString()}</p>
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full ${
                          item.approval_status === 'approved' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' 
                            : 'bg-amber-50 text-amber-700 border border-amber-200/50'
                        }`}>
                          {item.approval_status}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Promotional Subscription Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-[#19a194]/25 p-6 rounded-2xl border border-slate-700/80 shadow-xl text-white space-y-5 sticky top-6 overflow-hidden">
              
              {/* Decorative Background Blur */}
              <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-[#19a194]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center gap-2">
                <span className="bg-[#19a194]/20 text-[#19a194] border border-[#19a194]/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles size={12} /> LavishNest Pro Boost
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-black leading-snug">
                  Accelerate Your Property Sales
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Subscribe to our premium marketing package and let our dedicated team drive targeted traffic, social media ad campaigns, and priority placement for your properties.
                </p>
              </div>

              <div className="space-y-2.5 pt-1 border-t border-slate-700/60">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <ShieldCheck size={15} className="text-[#19a194] shrink-0" /> Featured Marketplace Spotlight
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <ShieldCheck size={15} className="text-[#19a194] shrink-0" /> Targeted Social Media Ad Blast
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <ShieldCheck size={15} className="text-[#19a194] shrink-0" /> Dedicated Real Estate Agent Support
                </div>
              </div>

              <div className="pt-2">
               <Link 
  href="/owner/subscribe"
  className="w-full bg-[#19a194] hover:bg-[#148378] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2"
>
  Upgrade Marketing Plan <ArrowRight size={14} />
</Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}