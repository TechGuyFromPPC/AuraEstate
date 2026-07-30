import { createClient } from "@/utils/supabase/server";
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, XCircle, ArrowLeft, Building2, FileText, MapPin, ShieldCheck, Calculator, PhoneCall } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PublicPropertyDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // Fetch the specific listing details by its unique property ID
  const { data: listing, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !listing) {
    notFound();
  }

  // Calculate Price per Square Meter if lot_area and price are available
  const lotAreaNum = Number(listing.lot_area) || 0;
  const priceNum = Number(listing.price) || 0;
  const pricePerSqm = lotAreaNum > 0 ? priceNum / lotAreaNum : null;

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12 pb-24">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Top Bar: Back & Approval Status */}
        <div className="flex items-center justify-between">
          <Link 
            href="/" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm transition"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1 ${
            listing.approval_status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
            listing.approval_status === 'rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
          }`}>
            <ShieldCheck size={14} /> Status: {listing.approval_status}
          </span>
        </div>

        {/* Main Details Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-8">
          
          {/* Header & Financial Metrics */}
          <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#4f46e5] uppercase tracking-wider">
                {listing.property_type?.replace(/_/g, ' ')}
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-1">
                {listing.title || 'Untitled Property'}
              </h1>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <MapPin size={13} className="text-[#4f46e5]" /> {listing.location || 'N/A'}
              </p>
            </div>
            <div className="text-right bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-[10px] uppercase font-bold text-slate-400">Total Investment / Asking Price</p>
              <p className="text-2xl md:text-3xl font-black text-[#4f46e5]">₱{priceNum.toLocaleString()}</p>
              {pricePerSqm && (
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  ₱{Math.round(pricePerSqm).toLocaleString()} / sqm
                </p>
              )}
            </div>
          </div>

          {/* Investor Highlights Grid: Specs & Financials */}
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-3">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Building2 size={14} className="text-[#4f46e5]" /> Property & Spatial Metrics
              </h3>
              <div className="space-y-2 text-xs text-slate-600">
                <p className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <strong className="text-slate-700">Lot Area:</strong> 
                  <span>{listing.lot_area ? `${listing.lot_area} sqm` : 'N/A'}</span>
                </p>
                <p className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <strong className="text-slate-700">Property Type:</strong> 
                  <span className="capitalize">{listing.property_type?.replace(/_/g, ' ') || 'N/A'}</span>
                </p>
                <p className="flex justify-between">
                  <strong className="text-slate-700">PRP ID No:</strong> 
                  <span>{listing.prp_id_no || 'N/A'}</span>
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-3">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <FileText size={14} className="text-[#4f46e5]" /> Administrative & Due Diligence
              </h3>
              <div className="space-y-2 text-xs text-slate-600">
                <p className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <strong className="text-slate-700">Listing Date:</strong> 
                  <span>{listing.listing_date || 'N/A'}</span>
                </p>
                <p className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <strong className="text-slate-700">Assigned Agent:</strong> 
                  <span>{listing.agent || 'N/A'}</span>
                </p>
                <p className="flex justify-between">
                  <strong className="text-slate-700">Entered By:</strong> 
                  <span>{listing.entered_by || 'N/A'}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Legal Security & Document Checklist */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#4f46e5]" /> Legal & Document Verification Checklist
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { label: 'Clean Title', val: listing.has_title },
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

          {/* Photo Gallery */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Property Photo Gallery & Site Visuals</h3>
            {listing.images && listing.images.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {listing.images.map((imgUrl: string, idx: number) => (
                  <div key={idx} className="relative h-64 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                    <Image src={imgUrl} alt={`Property visual ${idx + 1}`} fill className="object-cover hover:scale-105 transition duration-300" />
                  </div>
                ))}
              </div>
            ) : listing.image_url ? (
              <div className="relative h-72 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                <Image src={listing.image_url} alt="Property visual" fill className="object-cover" />
              </div>
            ) : (
              <p className="text-xs text-slate-400">No images uploaded for this asset.</p>
            )}
          </div>

          {/* Investor Action CTA */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#4f46e5]/5 p-6 rounded-2xl border border-[#4f46e5]/20">
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Interested in this investment opportunity?</h4>
              <p className="text-xs text-slate-600 mt-0.5">Request complete due diligence documents or schedule a site inspection with the managing broker.</p>
            </div>
            <a 
              href={`mailto:CherryBalisacanRealEstate@gmail.com?subject=Inquiry regarding Property: ${listing.title || listing.id}`}
              className="inline-flex items-center gap-2 bg-[#4f46e5] hover:bg-[#148378] text-white text-xs font-bold px-5 py-3 rounded-xl shadow-sm transition whitespace-nowrap"
            >
              <PhoneCall size={14} /> Request Due Diligence
            </a>
          </div>

        </div>

      </div>
    </main>
  );
}