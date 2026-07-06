import React from 'react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-16">
      
      {/* Dynamic Header Banner Section */}
      <div className="relative min-h-[40vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-zinc-950">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
          alt="Modern Real Estate Corporate Building"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 to-zinc-950 z-10" />
        
        <div className="relative z-20 max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-sky-400 uppercase bg-sky-950/50 px-3 py-1 rounded-full border border-sky-800/30">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Redefining Premium Real Estate
          </h1>
          <p className="text-zinc-300 text-sm md:text-base max-w-xl mx-auto font-light">
            Connecting visionaries, families, and investors with exceptional properties and unmatched local market expertise.
          </p>
        </div>
      </div>

      {/* Core Narrative / Split Section */}
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-500">Our Identity</span>
              <h2 className="text-3xl font-black text-zinc-900 tracking-tight uppercase">About Lavishnest Realty</h2>
            </div>
            <p className="text-zinc-600 text-sm leading-relaxed">
              At Lavishnest Realty, we believe that finding a property isn't just a transaction—it's a massive milestone toward building your future legacy. We specialize in curating high-quality real estate portfolios, premium land opportunities, and luxury residential listings.
            </p>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Whether you are looking for an idyllic paradise retreat, a strategic commercial asset, or looking to maximize the value of your existing investments, our team acts as your dedicated guide from discovery to close.
            </p>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-zinc-100">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
              alt="Luxury Residential Estate Architecture"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </div>

      <hr className="border-zinc-100 max-w-5xl mx-auto" />

      {/* How We Can Help Section */}
      <div className="bg-zinc-50/50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center space-y-2 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-500">Our Services</span>
            <h2 className="text-3xl font-black text-zinc-900 tracking-tight uppercase">How We Help You Succeed</h2>
            <p className="text-zinc-500 text-sm max-w-md mx-auto">
              Tailored brokerage and automation solutions built to take the guesswork out of real estate acquisition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white border border-zinc-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-lg flex items-center justify-center font-bold text-lg">
                🔍
              </div>
              <h3 className="font-bold text-zinc-950 uppercase tracking-wide text-sm">Verified Marketplace</h3>
              <p className="text-zinc-500 text-xs leading-relaxed">
                Skip the cluttered forums. Access thousands of strictly vetted land titles, houses, and leasing properties under our verified public catalog layout.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-zinc-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-10 h-10 bg-cyan-50 text-cyan-600 rounded-lg flex items-center justify-center font-bold text-lg">
                📈
              </div>
              <h3 className="font-bold text-zinc-950 uppercase tracking-wide text-sm">Seamless Listing Distribution</h3>
              <p className="text-zinc-500 text-xs leading-relaxed">
                Are you an owner or developer? Submit your properties securely into our engine. Once approved by our admins, your listing gets pushed instantly to high-intent buyers.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-zinc-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-lg">
                🤝
              </div>
              <h3 className="font-bold text-zinc-950 uppercase tracking-wide text-sm">Dedicated Portals</h3>
              <p className="text-zinc-500 text-xs leading-relaxed">
                We empower agents and supervisors with distinct administrative workflows, clear pipeline updates, and structured backend property controls.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}