import React from 'react';
import { Droplets, Sun, Wind, Shield, CheckCircle2, Check } from 'lucide-react';

const tips = [
  {
    icon: <Sun className="text-orange-500" />,
    title: "Sun Protection",
    text: "Always apply broad-spectrum sunscreen with at least SPF 30, even on cloudy days."
  },
  {
    icon: <Droplets className="text-blue-500" />,
    title: "Hydration is Key",
    text: "Drink plenty of water and use a moisturizer suitable for your skin type daily."
  },
  {
    icon: <Wind className="text-indigo-500" />,
    title: "Gentle Cleansing",
    text: "Wash your face twice a day with a mild cleanser to remove dirt and excess oil."
  },
  {
    icon: <Shield className="text-emerald-500" />,
    title: "Healthy Diet",
    text: "Eat antioxidant-rich foods like berries, leafy greens, and nuts for glowing skin."
  }
];

export default function SkinCareTips() {
  return (
    <section id="tips" className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
              Expert Skin Care Tips for <br />
              <span className="text-teal-500">Healthy, Glowing Skin</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Maintaining healthy skin doesn't have to be complicated. Follow these simple 
              yet effective tips from our dermatologists to keep your skin at its best.
            </p>

            <div className="space-y-6">
              {tips.map((tip, index) => (
                <div 
                  key={index} 
                  className="group flex gap-4 p-4 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 transition-colors group-hover:bg-teal-500 group-hover:text-white">
                    {React.cloneElement(tip.icon as React.ReactElement, { 
                      className: "transition-colors group-hover:text-white" 
                    })}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1 group-hover:text-teal-600 transition-colors">{tip.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-teal-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[3rem] bg-white p-8 shadow-2xl ring-1 ring-slate-100">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">Daily Skin Routine</h3>
                  <p className="text-sm text-slate-500">A checklist for healthy skin</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                  <CheckCircle2 size={24} />
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { time: "Morning", task: "Gentle Cleanser", detail: "Remove overnight oils" },
                  { time: "Morning", task: "Vitamin C Serum", detail: "Antioxidant protection" },
                  { time: "Morning", task: "Moisturizer + SPF", detail: "Hydrate and protect" },
                  { time: "Evening", task: "Double Cleanse", detail: "Remove makeup & SPF" },
                  { time: "Evening", task: "Treatment", detail: "Retinol or targeted serum" },
                  { time: "Evening", task: "Night Cream", detail: "Deep repair & hydration" }
                ].map((item, i) => (
                  <div key={i} className="group flex items-center gap-4 rounded-2xl border border-slate-50 bg-slate-50/50 p-4 transition-all hover:bg-teal-50/50 hover:border-teal-100">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-white transition-colors group-hover:border-teal-500 group-hover:bg-teal-500">
                      <Check size={12} className="text-white opacity-0 group-hover:opacity-100" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-800">{item.task}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{item.time}</span>
                      </div>
                      <p className="text-xs text-slate-500">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-teal-500 p-6 text-white">
                <p className="text-sm font-medium leading-relaxed">
                  "Consistency is the most important factor in any skincare routine. Stick to it for at least 4-6 weeks to see real results."
                </p>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest opacity-80">— SmartSkin AI Expert</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
