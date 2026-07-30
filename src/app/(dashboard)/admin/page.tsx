import { createClient } from '@/utils/supabase/server';
import { updateListingStatus } from './actions';
import Link from 'next/link';
import { CheckCircle2, XCircle, Clock, ArrowRight } from 'lucide-react';

async function getAllListings() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Fetch error:", error);
    return [];
  }
  
  return data || [];
}

export default async function AdminDashboard() {
  const listings = await getAllListings();

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto min-h-screen bg-slate-50">
      <div className="mb-8">
        <span className="text-xs font-bold text-[#4f46e5] uppercase tracking-wider">Admin Control Panel</span>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-1">Property Review & Approvals</h1>
        <p className="text-xs text-slate-500 mt-1">Review submitted property specifications, documentation checklists, and approve listings for public investor viewing.</p>
      </div>
      
      <div className="grid gap-4">
        {listings.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-2">
            <p className="text-sm text-slate-500">No property listings found in the database.</p>
          </div>
        ) : (
          listings.map((item) => (
            <div 
              key={item.id} 
              className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm hover:border-[#4f46e5]/60 transition"
            >
              {/* Clickable Area linking to detailed view */}
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    item.approval_status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 
                    item.approval_status === 'rejected' ? 'bg-rose-100 text-rose-800' : 
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {item.approval_status === 'approved' && <CheckCircle2 size={12} />}
                    {item.approval_status === 'rejected' && <XCircle size={12} />}
                    {item.approval_status === 'pending' && <Clock size={12} />}
                    {item.approval_status || 'pending'}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">PRP ID: {item.prp_id_no || 'N/A'}</span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-base md:text-lg">
                    {item.title || 'Untitled Listing'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Location: <strong className="text-slate-700">{item.location || 'N/A'}</strong> | Owner ID: <span className="font-mono">{item.owner_id}</span>
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-semibold pt-1">
                  <span className="text-[#4f46e5]">₱{Number(item.price || 0).toLocaleString()}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-600">{item.lot_area ? `${item.lot_area} sqm` : 'Area N/A'}</span>
                  <span className="text-slate-300">•</span>
                  <Link 
                    href={`/property/${item.id}`} 
                    className="text-slate-900 hover:text-[#4f46e5] inline-flex items-center gap-1 transition underline decoration-slate-300 underline-offset-4"
                  >
                    View Full Details <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center gap-2 w-full md:w-auto justify-end border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                <form action={updateListingStatus} className="flex gap-2 w-full md:w-auto">
                  <input type="hidden" name="id" value={item.id} />
                  
                  <button 
                    type="submit" 
                    name="status" 
                    value="approved" 
                    className="flex-1 md:flex-initial bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold rounded-xl transition shadow-sm cursor-pointer"
                  >
                    Approve
                  </button>
                  <button 
                    type="submit" 
                    name="status" 
                    value="rejected" 
                    className="flex-1 md:flex-initial bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-xs font-bold rounded-xl transition shadow-sm cursor-pointer"
                  >
                    Reject
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}