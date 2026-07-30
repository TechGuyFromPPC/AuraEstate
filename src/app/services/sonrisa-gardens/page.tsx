"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Building2, MapPin, Target, ChevronRight, Home, CheckCircle2 } from 'lucide-react';

export default function SonrisaGardensPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
        <Image 
          src="/son1.jpg" 
          alt="Sonrisa Gardens Architect's Perspective"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-[#ffcc33]">
            Sonrisa Gardens
          </h1>
          <p className="text-xl md:text-2xl text-white font-light">
            "Where Dreams Bloom"
          </p>
        </div>
      </section>

      {/* --- CONTENT SECTION --- */}
      <section className="max-w-6xl mx-auto py-16 px-8 grid md:grid-cols-3 gap-12">
        
        {/* Left Column: Details */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-[#4f46e5] mb-4 flex items-center gap-2">
              <Target /> Project Overview
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Sonrisa Gardens, a masterpiece by Suntrust Properties, is a sprawling 34,955 sqm development 
              located in Brgy. San Pedro, Puerto Princesa City. It perfectly fuses modern Asian 
              elegance with the serene embrace of nature to offer a premium lifestyle.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-[#4f46e5] mb-6 flex items-center gap-2">
              <MapPin /> Location Advantages
            </h3>
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                "Proximity to Puerto Princesa International Airport",
                "Minutes from Robinsons Place Philippines",
                "Accessible to major regional hospitals",
                "Situated in a prime residential hub"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-600">
                  <CheckCircle2 className="text-[#ffcc33] shrink-0" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: CTA */}
        <div className="bg-[#4f46e5] text-white p-8 rounded-2xl shadow-xl h-fit">
          <Building2 size={48} className="text-[#ffcc33] mb-6" />
          <h3 className="text-2xl font-bold mb-4">Invest in Your Future</h3>
          <p className="text-white/80 mb-8">
            Access our specialized investment tool to calculate unit pricing and your monthly amortization plans.
          </p>
          <Link 
            href="/services/sonrisa-gardens/calculator"
            className="w-full flex items-center justify-center gap-2 bg-[#ffcc33] text-[#4f46e5] font-bold py-4 rounded-xl hover:bg-white transition-all"
          >
            Go to Calculator <ChevronRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}