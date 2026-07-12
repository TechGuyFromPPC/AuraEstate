import Link from 'next/link';
import { Home, Building2, PencilRuler, Hammer, Wrench, Zap, Sofa, ClipboardCheck, Send } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    { 
      title: "Construction", 
      slug: "construction",
      desc: "End-to-end building solutions from residential homes to commercial complexes.",
      img: "bg-slate-800" // You can replace this with a real image URL
    },

  { 

  title: "Sonrisa Gardens", 
  slug: "sonrisa-gardens", // Add this line
  desc: "Experience luxury living in Puerto Princesa. View units and calculate your investment.", 
  icon: <Building2 size={24} />,
  // You don't need the 'link' property if you use the href={`/services/${service.slug}`} pattern
},
    { 
      title: "Renovation & Remodeling", 
      slug: "renovation",
      desc: "Modernizing your existing spaces with expert structural and aesthetic upgrades.",
      img: "bg-slate-700" 
    },
    { 
      title: "Design & Build", 
      slug: "design-build",
      desc: "Unified project delivery where we handle everything from architectural plans to completion.",
      img: "bg-slate-600" 
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section with Background */}
      <div className="relative h-64 flex items-center justify-center bg-slate-900 text-white">
        <div className="absolute inset-0 opacity-40 bg-[url('/construction-bg.jpg')] bg-cover bg-center"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-black uppercase tracking-widest">Other Services</h1>
          <p className="mt-2 text-slate-300 max-w-lg">Beyond real estate, we build your vision. Our expert construction arm ensures quality from foundation to finish.</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-6 py-12">
       <div className="grid md:grid-cols-3 gap-6">
  {services.map((service, index) => (
    <Link 
      // Use the slug if it's unique, otherwise fallback to the index
      key={service.slug || index} 
      href={`/services/${service.slug}`}
      className="group block p-8 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-xl hover:border-amber-500 transition-all duration-300"
    >
              <div className={`w-12 h-12 ${service.img} rounded-lg mb-6 group-hover:bg-amber-500 transition-colors`}></div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
              <span className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-amber-600 group-hover:translate-x-2 transition-transform">Learn More →</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}