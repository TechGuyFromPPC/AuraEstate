'use server'

import { createClient } from '../../../utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function logMarketingActivity(listingId: string, note: string) {
  const supabase = await createClient()

  // Get current session data
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Log activity note to the database (Assuming an activity_logs table matches your schema)
  const { error } = await supabase.from('marketing_logs').insert({
    listing_id: listingId,
    agent_id: user.id,
    notes: note,
  })

  if (error) throw new Error(error.message)

  revalidatePath('/agent')
}