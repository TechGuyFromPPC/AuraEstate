"use client";

import { useActionState } from "react";
import { createListing } from "../app/(dashboard)/owner/actions";

export default function AddListingForm() {
  const [state, formAction, pending] = useActionState(createListing, { success: false });

  if (state?.success) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center shadow-sm">
        <h3 className="text-xl font-bold text-emerald-900">Congrats!</h3>
        <p className="text-emerald-700 mt-2">Your listing is submitted.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm h-fit">
      <h2 className="text-xl font-semibold text-zinc-800 mb-4">List a New Property</h2>
      
      {/* Ensure encType is set for file uploads */}
<form action={formAction} className="space-y-4">        <div>
          <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Property Title</label>
          <input name="title" type="text" required className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" placeholder="e.g., 500sqm Commercial Lot near Highway" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Price (PHP)</label>
            <input name="price" type="number" required className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" placeholder="2500000" />
          </div>
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Location</label>
            <input name="location" type="text" required className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" placeholder="e.g., San Jose, Puerto Princesa" />
          </div>
        </div>

       <div className="grid grid-cols-2 gap-4">
  {/* Property Type Column */}
  <div>
    <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">
      Property Type
    </label>
    <select
      name="property_type"
      className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm bg-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
    >
      <option value="lot">Lot Only</option>
      <option value="house_and_lot">House & Lot</option>
      <option value="commercial">Commercial Space</option>
    </select>
  </div>

  {/* Transaction Type Column */}
  <div>
    <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">
      Transaction Type
    </label>
    <select
      name="status"
      className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm bg-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
    >
      <option value="sell">For Sale</option>
      <option value="lease">For Lease</option>
    </select>
  </div>
</div>

{/* Property Image Label */}
<div className="mt-4">
  <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">
    Property Image
  </label>
  <input 
    name="image" 
    type="file" 
    accept="image/*" 
    required 
    className="mt-1 block w-full text-sm text-zinc-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700" 
  />
</div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Description</label>
          <textarea name="description" rows={3} className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm" placeholder="Describe accessibility, landmarks nearby..."></textarea>
        </div>

        <div className="border-t border-zinc-200 pt-4">
          <label className="text-sm font-semibold text-zinc-800">Select Marketing Package</label>
          <div className="mt-2 space-y-2">
            <label className="flex items-start gap-3 rounded-lg border border-zinc-200 p-3 hover:bg-zinc-50 cursor-pointer">
              <input type="radio" name="tier" value="free" defaultChecked />
              <div>
                <p className="text-sm font-medium text-zinc-900">Standard (Free)</p>
                <p className="text-xs text-zinc-500">Lists your property safely on our public catalog.</p>
              </div>
            </label>
            <label className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/50 p-3 hover:bg-amber-50 cursor-pointer">
              <input type="radio" name="tier" value="subscription" />
              <div>
                <p className="text-sm font-semibold text-zinc-900 text-amber-900">★ Premium Marketing</p>
                <p className="text-xs text-amber-700">Unlocks professional marketing workflows.</p>
              </div>
            </label>
          </div>
        </div>

        <button type="submit" disabled={pending} className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 shadow">
          {pending ? "Submitting..." : "Submit Property for Review"}
        </button>
      </form>
    </div>
  );
}