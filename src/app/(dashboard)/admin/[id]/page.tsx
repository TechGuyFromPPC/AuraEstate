import { createClient } from "@/utils/supabase/server";
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, XCircle, ArrowLeft, Building2, FileText } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminListingDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // Fetch the specific listing details
  const { data: listing, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !listing) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Back Button & Status Header */}
        <div className="flex items-center justify-between">
          <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm transition">
            <ArrowLeft size={14} /> Back to Approvals
          </Link>
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
            listing.approval_status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
            listing.approval_status === 'rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
          }`}>
            Status: {listing.approval_status}
          </span>
        </div>

        {/* Main Details Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-8">
          
          {/* Header Info */}
          <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#4f46e5] uppercase tracking-wider">
                {listing.property_type?.replace(/_/g, ' ')}
              </span>
              <h1 className="text-2xl font-black text-slate-900 mt-1">{listing.title || 'Untitled Property Submission'}</h1>
              <p className="text-xs text-slate-500 mt-1">PRP ID No: <span className="font-mono font-semibold text-slate-700">{listing.prp_id_no || 'N/A'}</span></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-slate-400">Asking Price</p>
              <p className="text-2xl font-black text-[#4f46e5]">₱{Number(listing.price).toLocaleString()}</p>
            </div>
          </div>

          {/* Grid Information: Owner & Property Details */}
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-3">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Building2 size={14} className="text-[#4f46e5]" /> Owner / Submitter Details
              </h3>
              <div className="space-y-1.5 text-xs text-slate-600">
                <p><strong className="text-slate-700">Owner Name:</strong> {listing.owner_name || 'N/A'}</p>
                <p><strong className="text-slate-700">Email:</strong> {listing.email || 'N/A'}</p>
                <p><strong className="text-slate-700">Contact No:</strong> {listing.contact_no || 'N/A'}</p>
                <p><strong className="text-slate-700">Address:</strong> {listing.address || 'N/A'}</p>
                <p><strong className="text-slate-700">Owner ID UUID:</strong> <span className="font-mono text-[10px]">{listing.owner_id}</span></p>
              </div>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-3">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <FileText size={14} className="text-[#4f46e5]" /> Property Specifics
              </h3>
              <div className="space-y-1.5 text-xs text-slate-600">
                <p><strong className="text-slate-700">Location:</strong> {listing.location}</p>
                <p><strong className="text-slate-700">Lot Area:</strong> {listing.lot_area || 'N/A'}</p>
                <p><strong className="text-slate-700">Assigned Agent:</strong> {listing.agent || 'N/A'}</p>
                <p><strong className="text-slate-700">Entered By:</strong> {listing.entered_by || 'N/A'}</p>
                <p><strong className="text-slate-700">Submitted Date:</strong> {listing.listing_date || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Checklist of Requirements */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Documentary Requirements Checklist</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { label: 'Title', val: listing.has_title },
                { label: 'Tax Dec', val: listing.has_tax_dec },
                { label: 'Tax Clearance', val: listing.has_tax_clearance },
                { label: 'Tax Map', val: listing.has_tax_map },
                { label: 'Survey Plan', val: listing.has_survey_plan },
                { label: 'Owner ID', val: listing.has_owner_id },
                { label: 'TIN ID', val: listing.has_tin_id },
              ].map((item, idx) => (
                <div key={idx} className={`p-3 rounded-xl border flex items-center justify-between ${item.val ? 'bg-emerald-50/50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                  <span className="font-medium">{item.label}</span>
                  {item.val ? <CheckCircle2 size={16} className="text-emerald-600" /> : <XCircle size={16} className="text-slate-300" />}
                </div>
              ))}
            </div>
          </div>

          {/* Attached Images Gallery */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Uploaded Images ({listing.images?.length || 0})</h3>
            {listing.images && listing.images.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {listing.images.map((imgUrl: string, idx: number) => (
                  <div key={idx} className="relative h-36 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <Image src={imgUrl} alt="Property submission" fill className="object-cover" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No images uploaded for this listing.</p>
            )}
          </div>

        </div>

      </div>
    </main>
  );
}