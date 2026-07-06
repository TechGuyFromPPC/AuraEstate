'use server'

import { createClient } from '../../../utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateListingStatus(listingId: string, status: 'approved' | 'rejected') {
  const supabase = await createClient()

  // Verify the current user is an admin before allowing the update
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required')
  }

  // Update the listing status
  const { error } = await supabase
    .from('listings')
    .update({ approval_status: status })
    .eq('id', listingId)

  if (error) throw new Error(error.message)

  revalidatePath('/admin')
}