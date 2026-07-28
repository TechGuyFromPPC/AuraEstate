'use server';

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function createListing(prevState: any, formData: FormData) {
  const supabase = await createClient();

  // 1. Get current logged-in user session
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    return { success: false, error: "Unauthorized user." };
  }

  // 2. Extract standard fields
  const prp_id_no = formData.get("prp_id_no") as string;
  const property_type = formData.get("property_type") as string;
  const listing_date = formData.get("date") as string || null;
  const owner_name = formData.get("owner_name") as string;
  const address = formData.get("address") as string;
  const contact_no = formData.get("contact_no") as string;
  const location = formData.get("location") as string;
  const lot_area = formData.get("lot_area") as string;
  const price = Number(formData.get("price"));
  const email = formData.get("email") as string;
  const agent = formData.get("agent") as string;
  const entered_by = formData.get("entered_by") as string;
  const submitted_by = formData.get("submitted_by") as string;

  // 3. Extract checkboxes (if checked they return "on", otherwise null/false)
  const has_title = formData.get("has_title") === "on";
  const has_tax_dec = formData.get("has_tax_dec") === "on";
  const has_tax_clearance = formData.get("has_tax_clearance") === "on";
  const has_tax_map = formData.get("has_tax_map") === "on";
  const has_survey_plan = formData.get("has_survey_plan") === "on";
  const has_owner_id = formData.get("has_owner_id") === "on";
  const has_tin_id = formData.get("has_tin_id") === "on";

  // 4. Handle file uploads
  const files = formData.getAll("images") as File[];
  const uploadedImageUrls: string[] = [];

  for (const file of files) {
    if (file && file.size > 0) {
      const fileExt = file.name.split(".").pop();
const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${user.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("listings") // Ensure you have a 'listings' bucket in Supabase Storage
        .upload(filePath, file);

      if (!uploadError) {
        const { data: publicUrlData } = supabase.storage
          .from("listings")
          .getPublicUrl(filePath);

        uploadedImageUrls.push(publicUrlData.publicUrl);
      }
    }
  }

  // Set first uploaded image as primary thumbnail image_url (if available)
  const primaryImageUrl = uploadedImageUrls.length > 0 ? uploadedImageUrls[0] : null;

  // 5. Insert data into the fresh table
  const { error: insertError } = await supabase.from("listings").insert({
    owner_id: user.id,
    prp_id_no,
    property_type,
    listing_date,
    owner_name,
    address,
    contact_no,
    location,
    lot_area,
    price,
    email,
    agent,
    entered_by,
    images: uploadedImageUrls,
    image_url: primaryImageUrl,
    has_title,
    has_tax_dec,
    has_tax_clearance,
    has_tax_map,
    has_survey_plan,
    has_owner_id,
    has_tin_id,
    submitted_by,
    approval_status: "pending",
  });

  if (insertError) {
    console.error("Insertion error:", insertError.message);
    return { success: false, error: insertError.message };
  }

  revalidatePath("/owner");
  return { success: true };
}