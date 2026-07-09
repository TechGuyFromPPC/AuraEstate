"use client";

import { useState } from "react";
import { useActionState } from "react";
import { createListing } from "../app/(dashboard)/owner/actions";

export default function AddListingForm() {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [state, formAction, pending] = useActionState(createListing, { success: false });

  if (state?.success) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center shadow-sm">
        <h3 className="text-xl font-bold text-emerald-900">Congrats!</h3>
        <p className="text-emerald-700 mt-2">Your listing is submitted.</p>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileNames = Array.from(e.target.files).map((file) => file.name);
      setSelectedFiles(fileNames);
    }
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm h-fit">
      <form action={formAction} className="space-y-6">
        {/* 1. Header Information */}
        <div className="grid grid-cols-2 gap-4">
          <input name="prp_id_no" placeholder="PRP ID NO" className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
<div>
  <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Property Type</label>
  <select
    name="property_type"
    required
    className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm bg-white"
  >
    <option value="raw_land">Raw Land / Lot</option>
    <option value="beachfront">Beachfront Property</option>
    <option value="house_and_lot">House & Lot</option>
    <option value="condominium">Condominiums</option>
    <option value="for_assume">For Assume</option>
    <option value="preselling">Pre-Selling / Development</option>
    <option value="commercial">Commercial Space</option>
    <option value="construction">Construction Services</option>
  </select>
</div>        </div>

        {/* 2. Personal Information */}
        <div className="space-y-3">
          <input name="date" type="date" className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          <input name="owner_name" placeholder="Name" required className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          <input name="address" placeholder="Address" className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          <input name="contact_no" placeholder="Contact No" required className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          <input name="location" placeholder="Property Location" required className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          <div className="grid grid-cols-2 gap-4">
            <input name="lot_area" placeholder="Lot Area" className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
            <input name="price" type="number" placeholder="Owner's Price" required className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          </div>
          <input name="email" type="email" placeholder="Email Address" className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          <input name="agent" placeholder="Agent" className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
          <input name="entered_by" placeholder="Entered By" className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
        </div>

        {/* 3. Image Upload Section */}
        <div>
          <label className="block text-xs font-medium uppercase text-zinc-500 mb-2">Property Images</label>
          <input id="file-upload" name="images" type="file" accept="image/*" multiple required className="hidden" onChange={handleFileChange} />
          <label htmlFor="file-upload" className="cursor-pointer inline-flex items-center px-4 py-2 border border-emerald-600 text-emerald-700 bg-emerald-50 rounded-md hover:bg-emerald-100 transition">
            Choose Images
          </label>
          {selectedFiles.length > 0 && (
            <p className="mt-2 text-xs text-zinc-500">{selectedFiles.length} file(s) selected</p>
          )}
        </div>

        {/* 4. Checklist of Requirements */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-bold text-zinc-800 mb-3">Checklist of Requirements</h3>
          <div className="grid grid-cols-1 gap-2">
            {[
              { label: 'Title', name: 'has_title' },
              { label: 'Tax Dec', name: 'has_tax_dec' },
              { label: 'Tax Clearance', name: 'has_tax_clearance' },
              { label: 'Tax Map', name: 'has_tax_map' },
              { label: 'Survey Plan', name: 'has_survey_plan' },
              { label: 'ID of Owner (& spouse/heirs)', name: 'has_owner_id' },
              { label: 'TIN ID', name: 'has_tin_id' },
            ].map((req) => (
              <label key={req.name} className="flex items-center gap-2 text-sm text-zinc-600 bg-zinc-50 p-2 rounded">
                <input type="checkbox" name={req.name} className="rounded border-zinc-300 text-emerald-600" />
                {req.label}
              </label>
            ))}
          </div>
          <input name="submitted_by" placeholder="Submitted By (Name)" className="mt-4 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" />
        </div>

        <button type="submit" disabled={pending} className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800">
          {pending ? "Submitting..." : "Submit Property for Review"}
        </button>
      </form>
    </div>
  );
}