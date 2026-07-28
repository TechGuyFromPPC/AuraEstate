"use client";

import { useState } from 'react';
import Image from 'next/image';
// Ensure all these icons are inside the curly braces
import { Calculator, Banknote, CreditCard, TrendingUp, Info, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const unitData = {
  studio: {
    name: "Studio Unit (21 sqm)",
    tcp: 3787560, straightDP: 12291.87,
    stepUp: [7802.23, 10257.98, 12625.20, 14203.35, 16570.58],
    balloon: [6789.91, 8608.09, 10329.71, 12912.14, 14633.75, 30300.48],
    loanable: 3030048, image: "/studio-unit.jpg"
  },
  oneBedroom: {
    name: "1-Bedroom Unit (28 sqm)",
    tcp: 5712000, straightDP: 18706.67,
    stepUp: [12613.33, 15470.00, 19040.00, 21420.00, 24990.00],
    balloon: [11163.64, 12981.82, 15578.18, 19472.73, 22069.09, 45696.00],
    loanable: 4569600, image: "/1br-unit.jpg"
  },
  twoBedroom: {
    name: "2-Bedroom Unit (69 sqm)",
    tcp: 14141280, straightDP: 46637.60,
    stepUp: [32853.20, 38299.30, 47137.60, 53029.80, 61868.10],
    balloon: [29412.00, 32139.27, 38567.13, 48208.91, 54636.76, 113130.24],
    loanable: 11313024, image: "/2br-unit.jpg"
  }
};


export default function CalculatorPage() {
  const [unitType, setUnitType] = useState<keyof typeof unitData>('studio');
  const unit = unitData[unitType];

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <Link href="/services/sonrisa-gardens" className="text-[#19a194] flex items-center font-bold hover:underline">
          <ChevronLeft size={20} /> Back to Project
        </Link>

        {/* --- HEADER --- */}
        <div className="bg-white p-8 rounded-2xl border shadow-sm">
          <h1 className="text-2xl font-black text-[#19a194]">Payment Options Explained</h1>
          <p className="text-slate-600 mt-2">Choose the scheme that best fits your current budget and long-term financial goals.</p>
        </div>

        {/* --- DP SCHEMES --- */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold mb-2">Straight Monthly</h3>
            <p className="text-xs text-slate-500 mb-4">A fixed, predictable monthly payment for the entire 60-month term. Best for those who want consistent budgeting.</p>
            <p className="text-xl font-black text-[#19a194]">₱{unit.straightDP.toLocaleString()}/mo</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold mb-2">Step-Up Plan</h3>
            <p className="text-xs text-slate-500 mb-4">Payments start lower and increase gradually. Ideal if you expect your income to grow over time.</p>
            <p className="text-xl font-black text-[#19a194]">Starts at ₱{unit.stepUp[0].toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold mb-2">Balloon Scheme</h3>
            <p className="text-xs text-slate-500 mb-4">Lowest monthly commitment with small "balloon" payments every 12 months. Best for maximizing monthly cash flow.</p>
            <p className="text-xl font-black text-[#19a194]">Starts at ₱{unit.balloon[0].toLocaleString()}</p>
          </div>
        </div>

        {/* --- BANK FINANCING --- */}
        <div className="bg-white p-8 rounded-2xl border shadow-sm">
          <h3 className="font-bold mb-4 flex items-center gap-2"><Banknote /> Bank Financing (Estimated)</h3>
          <p className="text-sm text-slate-600 mb-6">This covers the remaining 80% balance of the unit price. Monthly rates are estimates based on an 8% annual interest rate.</p>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[10, 15, 20].map((y) => (
              <div key={y} className="p-4 border rounded-xl">
                <p className="font-bold">{y} Years</p>
                <p className="text-2xl font-black text-[#19a194]">
                  ₱{(unit.loanable * (y === 10 ? 0.01213 : y === 15 ? 0.00955 : 0.00836)).toLocaleString(undefined, {maximumFractionDigits: 0})}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}