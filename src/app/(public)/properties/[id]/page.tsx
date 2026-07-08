import { createClient } from '@/utils/supabase/server';
import Image from 'next/image';
import InquiryForm from '@/components/inquiry-form'; // Add this import


export default async function PropertyDetails({ params }: { params: { id: string } }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: property, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single();

  if (!property || error) return <div className="p-10 text-center">Property not found.</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24">
      <div className="grid md:grid-cols-3 gap-12">
        
        {/* LEFT COLUMN: Hero Content (2/3 width) */}
        <div className="md:col-span-2 space-y-8">
          {/* Hero Image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-100 shadow-lg">
             <Image src={property.image_url || '/placeholder.jpg'} alt={property.title} fill className="object-cover" />
          </div>
          
          {/* Title & Location */}
          <div>
            <h1 className="text-4xl font-black text-zinc-900">{property.title}</h1>
            <p className="text-zinc-500 mt-2 text-lg font-medium flex items-center">📍 {property.location}</p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-4 border-y border-zinc-200 py-6">
            <div className="text-center">
              <p className="text-xs text-zinc-400 uppercase tracking-wider font-bold">Bedrooms</p>
              <p className="text-xl font-black text-zinc-900 mt-1">{property.bedrooms || '-'}</p>
            </div>
            <div className="text-center border-x border-zinc-200">
              <p className="text-xs text-zinc-400 uppercase tracking-wider font-bold">Bathrooms</p>
              <p className="text-xl font-black text-zinc-900 mt-1">{property.bathrooms || '-'}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-zinc-400 uppercase tracking-wider font-bold">Area (sqm)</p>
              <p className="text-xl font-black text-zinc-900 mt-1">{property.sqm || '-'}</p>
            </div>
          </div>

          {/* Description */}
          <div className="prose max-w-none text-zinc-700 leading-relaxed">
            <h3 className="text-2xl font-bold text-zinc-900">About this property</h3>
            <p>{property.description || "No detailed description available."}</p>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Action Card (1/3 width) */}
        <div className="md:col-span-1">
          <div className="sticky top-24 border border-zinc-200 p-8 rounded-2xl shadow-sm bg-white">
            <p className="text-sm text-zinc-500 font-medium">Listed Price</p>
            <p className="text-4xl font-black text-zinc-950 mt-1 mb-8">₱{Number(property.price).toLocaleString()}</p>
            <a 
  href="https://wa.me/qr/M7EGAYGXYN2TF1"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md"
>
  {/* WhatsApp Logo */}
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.591 5.52 0 10.02-4.5 10.02-10.02s-4.5-10.02-10.02-10.02-10.02 4.5-10.02 10.02c0 1.95.576 3.657 1.565 5.257l-1.044 3.828 3.858-1.012z"/>
  </svg>
  Inquire via WhatsApp
</a>

{/* NEW FORM ADDED BELOW */}
  <InquiryForm propertyTitle={property.title} />
          </div>
        </div>
      </div>
    </div>
  );
}