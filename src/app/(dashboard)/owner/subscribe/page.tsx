'use client';

import { useState } from 'react';
import { CheckCircle2, ArrowLeft, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface Plan {
  name: string;
  monthlyPrice: number;
  annuallyPrice: number;
  description: string;
  features: string[];
  recommended?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Basic',
    monthlyPrice: 0,
    annuallyPrice: 0,
    description: 'Essential tools to list and manage your properties on the marketplace for free.',
    features: [
      'Up to 3 active property listings',
      'Standard marketplace placement',
      'Standard email support'
    ]
  },
  {
    name: 'Premium',
    monthlyPrice: 149,
    annuallyPrice: 119,
    description: 'Full-scale promotion and priority placement to accelerate your sales.',
    features: [
      'Unlimited property listings',
      'Featured homepage spotlight slot',
      'Targeted social media ad campaigns',
      'Dedicated real estate agent support'
    ],
    recommended: true
  }
];

export default function SubscriptionPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');

  return (
    <main className="min-h-screen bg-slate-50/70 py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Back Link */}
        <Link 
          href="/owner" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Owner Dashboard
        </Link>

        {/* Header Title & Subtitle */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#19a194] flex items-center justify-center gap-1.5">
            <Sparkles size={14} /> LavishNest Pro Boost
          </span>
          <h1 className="text-4xl font-black text-slate-900">Pricing Plans</h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            Sign up in less than 30 seconds. Try out our 7-day risk free trial, upgrade at anytime, no questions, no hassle.
          </p>
        </div>

        {/* Monthly / Annually Toggle Pill */}
        <div className="flex justify-center">
          <div className="bg-slate-200/80 p-1.5 rounded-full flex items-center shadow-inner">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-[#19a194] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              MONTHLY
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annually')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold transition-all ${
                billingCycle === 'annually'
                  ? 'bg-[#19a194] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ANNUALLY <span className="text-[10px] opacity-80">(Save 20%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid (2 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-4 max-w-3xl mx-auto">
          {plans.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annuallyPrice;

            return (
              <div 
                key={plan.name}
                className={`relative bg-white rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.recommended 
                    ? 'border-2 border-[#19a194] shadow-xl md:-translate-y-2' 
                    : 'border border-slate-200/80 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Recommended Badge */}
                {plan.recommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-white font-black text-[10px] tracking-wider px-3.5 py-1 rounded-full uppercase shadow-sm">
                    RECOMMENDED
                  </div>
                )}

                <div className="space-y-6">
                  {/* Plan Name & Price */}
                  <div className="text-center space-y-2 pt-2">
                    <h3 className="font-bold text-slate-900 text-lg">{plan.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-black text-slate-900">
                        ${price}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {price === 0 ? '/forever' : '/mo'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 px-2 min-h-[36px]">{plan.description}</p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3.5 pt-4 border-t border-slate-100">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs text-slate-600">
                        <CheckCircle2 size={16} className="text-[#19a194] shrink-0 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-8">
                  <button 
                    type="button"
                    className={`w-full py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase transition shadow-sm ${
                      plan.recommended 
                        ? 'bg-[#19a194] hover:bg-[#148378] text-white shadow-[#19a194]/20' 
                        : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'
                    }`}
                  >
                    SIGN UP TODAY
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </main>
  );
}