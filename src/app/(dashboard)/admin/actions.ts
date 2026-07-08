'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateListingStatus(formData: FormData) {
  const id = formData.get('id') as string
  const status = formData.get('status') as string

  const supabase = await createClient()

  const { error } = await supabase
    .from('listings')
    .update({ approval_status: status }) // This updates to 'approved' or 'rejected'
    .eq('id', id)

  if (error) {
    console.error("Error updating status:", error)
    return
  }

  // This forces the dashboard to refresh and show the new status color
  revalidatePath('/admin')
}