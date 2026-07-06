'use server'

import { createClient } from '../../../utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createListing(prevState: any, formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false };

  const { error } = await supabase.from('listings').insert({
    title: formData.get('title'),
    price: formData.get('price'),
    location: formData.get('location'),
    property_type: formData.get('property_type'),
    status: formData.get('status'),
    owner_id: user.id, // Ensure this matches exactly what is in your DB
  });

  if (error) {
    console.error("Database Insert Error:", error); // Check your terminal for this!
    return { success: false };
  }

  revalidatePath('/owner');
  return { success: true };
}