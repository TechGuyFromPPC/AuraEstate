import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-slate-200">
        <h1 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-widest">
          My Profile
        </h1>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
            <p className="text-slate-900 font-medium">{user.email}</p>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">User ID</label>
            <p className="text-slate-500 font-mono text-sm break-all bg-slate-50 p-2 rounded">{user.id}</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <form action="/auth/signout" method="POST">
  <button 
    type="submit" 
    className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors"
  >
    Sign Out
  </button>
</form>
        </div>
      </div>
    </div>
  )
}