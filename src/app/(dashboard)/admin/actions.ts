'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function updateListingStatus(formData: FormData) {
  const supabase = await createClient();
  
  const id = formData.get('id') as string;
  const status = formData.get('status') as string;

  if (!id || !status) {
    return;
  }

  const { error } = await supabase
    .from('listings')
    .update({ approval_status: status })
    .eq('id', id);

  if (error) {
    console.error('Error updating listing status:', error);
    return;
  }

  revalidatePath('/admin');
}