import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function POST() {
  const supabase = await createClient()

  // Sign out the user
  await supabase.auth.signOut()

  // Revalidate the home page to clear cached auth state
  revalidatePath('/', 'layout')
  
  // Redirect to the login page
  redirect('/login')
}