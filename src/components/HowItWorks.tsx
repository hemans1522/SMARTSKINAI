import React from 'react';
import { Upload, Search, FileText, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <Upload size={32} className="text-teal-500" />,
    title: "Upload Photo",
    description: "Take a clear photo of the affected skin area and upload it to our secure platform."
  },
  {
    icon: <Search size={32} className="text-teal-500" />,
    title: "AI Analysis",
    description: "Our advanced AI algorithms analyze the image against thousands of dermatological conditions."
  },
  {
    icon: <FileText size={32} className="text-teal-500" />,
    title: "Get Results",
    description: "Receive a detailed report with potential conditions and recommended next steps."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">How It Works</h2>
          <p className="mt-4 text-lg text-slate-600">Simple steps to get your skin analyzed by our AI</p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col items-center text-center cursor-pointer transition-all hover:-translate-y-2"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-xl shadow-slate-200/50 transition-all group-hover:bg-teal-500 group-hover:text-white group-hover:shadow-teal-500/20">
                {React.cloneElement(step.icon as React.ReactElement, { 
                  className: "transition-colors group-hover:text-white" 
                })}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-teal-600 transition-colors">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[70%] w-full h-[2px] bg-slate-200 -z-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
