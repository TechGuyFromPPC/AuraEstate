"use client"; // Required for form handling in Next.js

import { useState } from 'react';
import Image from 'next/image';
import { Home, Building2, PencilRuler, Hammer, Wrench, Zap, Sofa, ClipboardCheck, Send } from 'lucide-react';

const services = [
  { title: "Residential Construction", desc: "Custom homes built with precision.", icon: <Home size={24} /> },
  { title: "Commercial Construction", desc: "Expert solutions for business spaces.", icon: <Building2 size={24} /> },
  { title: "Design & Build", desc: "From concept plans to final finishes.", icon: <PencilRuler size={24} /> },
  { title: "Renovation", desc: "Modernizing and upgrading spaces.", icon: <Hammer size={24} /> },
  { title: "Structural & Civil", desc: "Reliable foundations and civil works.", icon: <Wrench size={24} /> },
  { title: "Electrical & Plumbing", desc: "Safe and efficient installations.", icon: <Zap size={24} /> },
  { title: "Interior Fit-Out", desc: "Aesthetic interior transformations.", icon: <Sofa size={24} /> },
  { title: "Project Management", desc: "On-time and on-budget delivery.", icon: <ClipboardCheck size={24} /> },
];

export default function ConstructionPage() {

    const [status, setStatus] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    // Add your form submission logic here (e.g., calling an API route or Zapier webhook)
    setTimeout(() => setStatus('Message sent! We will contact you soon.'), 1000);
  };

  return (
    <main className="relative min-h-screen p-6 text-white overflow-hidden">
      
      {/* Blurred Background Layer */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/construction-bg.jpg" 
          alt="Construction Background"
          fill
          className="object-cover blur-sm brightness-[0.2]" 
          priority
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 max-w-5xl mx-auto">
        
        {/* Logo Section */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-4 rounded-xl shadow-lg">
            <Image src="/terastone-logo.jpg" alt="Terastone Logo" width={300} height={100} />
          </div>
        </div>

        {/* Hero Text */}
        <h1 className="text-4xl font-black text-center uppercase tracking-widest mb-12 text-orange-500">
          Let's build your dream project today!
        </h1>

        {/* Services Section */}
        <section>
          <h2 className="text-xl font-bold uppercase mb-8 border-b-2 border-orange-500 inline-block">
            Our Services
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div 
                key={service.title} 
                className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-orange-500 hover:bg-slate-700 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="text-orange-500 mb-4">{service.icon}</div>
                <h3 className="font-bold text-sm uppercase mb-2">{service.title}</h3>
                <p className="text-slate-300 text-xs leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="mt-16 bg-slate-900/90 backdrop-blur-md p-8 rounded-2xl border border-slate-700">
          <h2 className="text-2xl font-black uppercase text-orange-500 mb-6 text-center">Request a Consultation</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <input type="text" placeholder="Your Name" required className="bg-slate-800 p-4 rounded-lg border border-slate-700 focus:border-orange-500 outline-none" />
            <input type="email" placeholder="Your Email" required className="bg-slate-800 p-4 rounded-lg border border-slate-700 focus:border-orange-500 outline-none" />
            <input type="text" placeholder="Project Type" className="bg-slate-800 p-4 rounded-lg border border-slate-700 focus:border-orange-500 outline-none md:col-span-2" />
            <textarea placeholder="Tell us about your dream project..." rows={4} className="bg-slate-800 p-4 rounded-lg border border-slate-700 focus:border-orange-500 outline-none md:col-span-2"></textarea>
            <button type="submit" className="md:col-span-2 bg-orange-500 hover:bg-orange-600 py-4 rounded-lg font-bold uppercase flex items-center justify-center gap-2 transition-colors">
              <Send size={18} /> {status || 'Send Request'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}