'use server'

import { createClient } from '../../../utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createListing(_prevState: any, formData: FormData) {
  const supabase = await createClient();

  // 1. Handle File Uploads
  const files = formData.getAll('images') as File[];
  const uploadedUrls: string[] = [];

  for (const file of files) {
    if (file.size > 0) { // Only upload if a file was actually selected
      const fileName = `${Date.now()}_${file.name}`; // Better naming convention
      const { data, error } = await supabase.storage
        .from('listings')
        .upload(fileName, file);
      
      if (data) {
        const { data: publicUrl } = supabase.storage
          .from('listings')
          .getPublicUrl(fileName);
        uploadedUrls.push(publicUrl.publicUrl);
      }
    }
  }

  // 2. Map all form fields to database columns
  const newListing = {
    // Header & Personal Info
    prp_id_no: formData.get('prp_id_no'),
    property_type: formData.get('property_type'),
    date: formData.get('date'),
    owner_name: formData.get('owner_name'),
    address: formData.get('address'),
    contact_no: formData.get('contact_no'),
    location: formData.get('location'),
    lot_area: formData.get('lot_area'),
    price: formData.get('price'),
    email: formData.get('email'),
    agent: formData.get('agent'),
    entered_by: formData.get('entered_by'),
    
    // Images
    images: uploadedUrls,
    
    // Checklist Fields (converting checkboxes to boolean)
    has_title: formData.get('has_title') === 'on',
    has_tax_dec: formData.get('has_tax_dec') === 'on',
    has_tax_clearance: formData.get('has_tax_clearance') === 'on',
    has_tax_map: formData.get('has_tax_map') === 'on',
    has_survey_plan: formData.get('has_survey_plan') === 'on',
    has_owner_id: formData.get('has_owner_id') === 'on',
    has_tin_id: formData.get('has_tin_id') === 'on',
    submitted_by: formData.get('submitted_by'),
  };

  // 3. Insert into database
  const { error } = await supabase.from('listings').insert([newListing]);

  if (error) {
    console.error("Database error:", error);
    return { success: false, error: "Failed to save to database" };
  }

  revalidatePath('/owner'); // Refresh the dashboard after adding
  return { success: true };
}