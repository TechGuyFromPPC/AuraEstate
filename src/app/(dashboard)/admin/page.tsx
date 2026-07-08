import { createClient } from '@/utils/supabase/server';
import { updateListingStatus } from './actions';


// src/app/(dashboard)/admin/page.tsx
async function getAllListings() {
  const supabase = await createClient();
  
  // Fetch everything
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
    <div className="p-6 md:p-10 max-w-6xl mx-auto min-h-screen bg-zinc-50">
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Admin Property Approval</h1>
      
      <div className="grid gap-4">
        {listings.length === 0 ? (
          <p className="text-zinc-500">No listings found.</p>
        ) : (
          listings.map((item) => (
            <div key={item.id} className="border border-zinc-200 p-4 rounded-lg flex justify-between items-center bg-white shadow-sm">
              <div>
                <h3 className="font-bold text-zinc-900">{item.title}</h3>
                <p className="text-sm text-zinc-500">Owner ID: {item.owner_id}</p>
                <span className={`inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded ${
                  item.approval_status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 
                  item.approval_status === 'rejected' ? 'bg-red-100 text-red-800' : 
                  'bg-amber-100 text-amber-800'
                }`}>
                  {item.approval_status}
                </span>
              </div>
              
              <div className="flex gap-2">
                <form action={updateListingStatus}>
                  {/* The hidden input carries the ID */}
                  <input type="hidden" name="id" value={item.id} />
                  
                  {/* The buttons share the same 'name' but have different 'values' */}
                  <button 
                    type="submit" 
                    name="status" 
                    value="approved" 
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 text-sm rounded transition-colors"
                  >
                    Approve
                  </button>
                  <button 
                    type="submit" 
                    name="status" 
                    value="rejected" 
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 text-sm rounded ml-2 transition-colors"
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