import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: property, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !property) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
        {/* Header Image */}
        {property.image_url && (
          <div className="h-64 w-full bg-zinc-200">
            <img 
              src={property.image_url} 
              alt={property.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-8">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold text-zinc-900">{property.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              property.approval_status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {property.approval_status.toUpperCase()}
            </span>
          </div>

          <p className="text-lg text-zinc-600 mt-2">{property.location}</p>
          
          <div className="mt-6 border-t border-zinc-100 pt-6">
            <p className="text-3xl font-black text-emerald-600">₱{Number(property.price).toLocaleString()}</p>
            <p className="text-zinc-500 mt-4 leading-relaxed">
              {property.description || "No description provided for this property."}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-zinc-50 p-4 rounded-lg">
              <span className="block text-xs text-zinc-400 uppercase tracking-wider">Type</span>
              <span className="font-medium capitalize">{property.property_type?.replace(/_/g, ' ')}</span>
            </div>
            <div className="bg-zinc-50 p-4 rounded-lg">
              <span className="block text-xs text-zinc-400 uppercase tracking-wider">Status</span>
              <span className="font-medium capitalize">{property.status}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}