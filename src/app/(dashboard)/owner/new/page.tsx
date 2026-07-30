import AddListingForm from '@/components/AddListingForm'; // Your existing form

export default function NewPropertyPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">List a New Property</h1>
        <p className="text-zinc-500 mt-2">
          Fill in the details below to add your property to the AuraRealty catalog. 
          Please ensure all documents from the requirements checklist are prepared.
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl border border-zinc-200 shadow-sm">
        <AddListingForm />
      </div>
    </div>
  );
}