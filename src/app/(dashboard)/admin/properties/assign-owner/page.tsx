import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { Building2, UserCheck, ShieldAlert } from 'lucide-react';

async function assignOwnerAction(formData: FormData) {
  'use server';
  const propertyId = formData.get('propertyId') as string;
  const newOwnerId = formData.get('newOwnerId') as string;

  const supabase = await createClient();

  const { error } = await supabase
    .from('listings')
    .update({ owner_id: newOwnerId === '' ? null : newOwnerId })
    .eq('id', propertyId);

  if (error) {
    console.error('Failed to update property owner:', error);
  }

  revalidatePath('/admin/properties/assign-owner');
}

export default async function AssignOwnerPage() {
  const supabase = await createClient();

  // Fetch all listings without referencing the non-existent 'title' column
  const { data: listings, error: listingsError } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false });

  if (listingsError) {
    console.error("Listings Fetch Error:", JSON.stringify(listingsError, null, 2));
  }

  // Fetch all available user accounts/profiles to select from
  const { data: profiles, error: profilesError } = await supabase
    .from('profiles')
    .select('id, full_name, email');

  if (profilesError) {
    console.error("Profiles Fetch Error:", JSON.stringify(profilesError, null, 2));
  }

  if (listingsError || profilesError) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center space-y-2">
        <ShieldAlert className="mx-auto text-red-600" size={32} />
        <p className="font-bold text-red-600 text-sm">Error loading data from Supabase.</p>
        <p className="text-xs text-slate-500">
          {listingsError?.message || profilesError?.message || "Check your terminal console for detailed error info."}
        </p>
      </div>
    );
  }

  const profileMap = new Map(profiles?.map((p) => [p.id, p]) || []);

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Property Ownership Management</h1>
          <p className="text-xs text-slate-500">Assign or transfer property ownership across your active user accounts.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="p-4">Property</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Current Owner</th>
                  <th className="p-4 text-right">Assign New Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {listings?.map((property) => {
                  const currentOwner = property.owner_id ? profileMap.get(property.owner_id) : null;
                  const propertyDisplayName = property.title || property.name || property.property_type || `Property #${property.id.slice(0, 6)}`;

                  return (
                    <tr key={property.id} className="hover:bg-slate-50/50 transition">
                      <td className="p-4 font-bold text-slate-900 max-w-xs truncate">
                        <div className="flex items-center gap-2">
                          <Building2 size={16} className="text-[#19a194] shrink-0" />
                          <span className="truncate">{propertyDisplayName}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-600 font-medium">{property.location || '—'}</td>
                      <td className="p-4">
                        {currentOwner ? (
                          <div className="space-y-0.5">
                            <p className="font-bold text-slate-900">{currentOwner.full_name}</p>
                            <p className="text-[10px] text-slate-400">{currentOwner.email}</p>
                          </div>
                        ) : (
                          <span className="text-amber-600 bg-amber-50 px-2 py-1 rounded font-bold text-[10px]">Unassigned</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <form action={assignOwnerAction} className="inline-flex items-center gap-2 justify-end">
                          <input type="hidden" name="propertyId" value={property.id} />
                          <select
                            name="newOwnerId"
                            defaultValue={property.owner_id || ''}
                            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#19a194]/20 focus:border-[#19a194]"
                          >
                            <option value="">-- Unassigned --</option>
                            {profiles?.map((profile) => (
                              <option key={profile.id} value={profile.id}>
                                {profile.full_name || profile.email}
                              </option>
                            ))}
                          </select>
                          <button
                            type="submit"
                            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-3 py-1.5 rounded-lg transition shadow-sm inline-flex items-center gap-1"
                          >
                            <UserCheck size={12} /> Save
                          </button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}