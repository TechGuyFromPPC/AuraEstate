'use server'

import { createClient } from '../../../utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createListing(formData: FormData) {
  const supabase = await createClient()

  // Get the current logged-in user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const location = formData.get('location') as string
  const property_type = formData.get('property_type') as string
  const status = formData.get('status') as string
  const tier = formData.get('tier') as string

  // Insert listing metadata into database
  const { error } = await supabase.from('listings').insert({
    owner_id: user.id,
    title,
    description,
    price,
    location,
    property_type,
    status,
    tier,
    approval_status: 'pending', // Requires admin approval
  })

  if (error) {
    return redirect(`/owner?error=${encodeURIComponent(error.message)}`)
  }

  // Refresh data on dashboard and redirect back
  revalidatePath('/owner')
  return redirect('/owner')
}