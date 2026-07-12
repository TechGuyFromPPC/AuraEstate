"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Calculator, ChevronLeft, Banknote, Info, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const unitData = {
  studio: { 
    name: "Studio Unit (21 sqm)", price: 3045400, miscFee: 243600,
    inclusions: "Kitchen cabinets, bathroom fixtures, smoke detector",
    view: "Garden & Amenity View", floor: "Ground Floor",
    image: "/studio.png"
  },
  oneBedroom: { 
    name: "1-Bedroom Unit (28 sqm)", price: 4200000, miscFee: 336000,
    inclusions: "Modular closets, kitchen cabinets, provision for AC",
    view: "City Skyline & Mountain View", floor: "Mid Floor",
    image: "/1br.png"
  },
  twoBedroom: { 
    name: "2-Bedroom Unit (42 sqm)", price: 6500000, miscFee: 520000,
    inclusions: "Spacious balcony, granite countertops, walk-in closet",
    view: "Full Sea & Resort View", floor: "Top Floor",
    image: "/2br.png"
  }
};

export default function CalculatorPage() {
  const [unitType, setUnitType] = useState<keyof typeof unitData>('studio');
  const [dpPercent, setDpPercent] = useState(20);
  const [months, setMonths] = useState(60);
  
  const unit = unitData[unitType];
  const total = unit.price + unit.miscFee;
  const downPaymentAmount = total * (dpPercent / 100);
  const loanBalance = total - downPaymentAmount;
  const monthlyDP = (downPaymentAmount - 20000) / months;

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <Link href="/services/sonrisa-gardens" className="text-[#19a194] flex items-center mb-6 font-bold hover:underline">
          <ChevronLeft size={20} /> Back to Project
        </Link>

        {/* --- MAIN INTERACTIVE SECTION --- */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="relative w-full h-[250px] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
              <Image src={unit.image} alt={unit.name} fill className="object-cover" priority />
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <label className="block text-xs font-bold text-slate-400 uppercase mb-4">Select Unit Type</label>
              <select className="w-full p-3 bg-slate-50 rounded-lg font-bold text-[#19a194] mb-6" value={unitType} onChange={(e) => setUnitType(e.target.value as keyof typeof unitData)}>
                {Object.entries(unitData).map(([key, u]) => <option key={key} value={key}>{u.name}</option>)}
              </select>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-500">Down Payment % ({dpPercent}%)</label>
                  <input type="range" min="10" max="50" value={dpPercent} onChange={(e) => setDpPercent(Number(e.target.value))} className="w-full accent-[#19a194]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500">Months to Pay DP ({months})</label>
                  <input type="number" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full p-2 bg-slate-50 rounded border border-slate-200" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h4 className="font-bold text-[#19a194] flex items-center gap-2 mb-2"><Info size={18} /> Room Specifications</h4>
              <p className="text-sm text-slate-600">Floor: <b className="text-slate-900">{unit.floor}</b></p>
              <p className="text-sm text-slate-600">View: <b className="text-slate-900">{unit.view}</b></p>
              <p className="text-sm text-slate-600 pt-2 border-t">Inclusions: <b className="text-slate-900">{unit.inclusions}</b></p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#19a194] text-white p-8 rounded-2xl shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-[#ffcc33]"><Calculator /> Payment Breakdown</h2>
              <div className="grid grid-cols-2 gap-6">
                <div><p className="text-sm opacity-80">Total Contract Price</p><p className="text-2xl font-black">₱{total.toLocaleString()}</p></div>
                <div><p className="text-sm opacity-80">Monthly DP Amortization</p><p className="text-3xl font-black text-[#ffcc33]">₱{monthlyDP.toLocaleString(undefined, {maximumFractionDigits: 0})}</p></div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-[#19a194] mb-4 flex items-center gap-2"><Banknote size={20} /> Bank Financing Estimates (80%)</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[5, 10, 15].map((year) => (
                  <div key={year} className="p-4 bg-slate-50 rounded-xl">
                    <p className="font-bold">{year} Years</p>
                    <p className="text-sm text-slate-600">₱{(loanBalance * (year === 5 ? 0.0198 : year === 10 ? 0.0116 : 0.0089)).toLocaleString(undefined, {maximumFractionDigits: 0})}/mo</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- INVESTMENT PROJECTED INCOME TABLE --- */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm mt-12">
          <h3 className="font-bold text-[#19a194] mb-6 flex items-center gap-2">
            <TrendingUp size={24} /> Investment Projected Income
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-slate-100 text-[#19a194]">
                  <th className="p-4 border">Unit Type</th>
                  <th className="p-4 border">Daily Rate</th>
                  <th className="p-4 border">Weekly Rate</th>
                  <th className="p-4 border">Monthly Profit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border font-bold">1-Bedroom</td>
                  <td className="p-4 border">1,800 - 2,500 PHP</td>
                  <td className="p-4 border">18,000 PHP</td>
                  <td className="p-4 border font-bold text-[#19a194]">50,000 PHP</td>
                </tr>
                <tr>
                  <td className="p-4 border font-bold">2-Bedroom</td>
                  <td className="p-4 border">3,000 - 4,000 PHP</td>
                  <td className="p-4 border">28,000 PHP</td>
                  <td className="p-4 border font-bold text-[#19a194]">80,000 PHP</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-400 mt-4 italic">
              *Figures above are based on average prices of units enrolled under listing sites in Puerto Princesa City.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}