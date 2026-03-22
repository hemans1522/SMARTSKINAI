import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              Have questions about our AI analysis or need technical support? 
              Our team is here to help you 24/7.
            </p>

            <div className="space-y-8">
              <ContactInfo 
                icon={<Mail className="text-teal-500" />} 
                title="Email Us" 
                detail="support@smartskin.ai" 
              />
              <ContactInfo 
                icon={<MessageSquare className="text-teal-500" />} 
                title="Live Chat" 
                detail="Available 24/7 in-app" 
              />
              <ContactInfo 
                icon={<MapPin className="text-teal-500" />} 
                title="Our Office" 
                detail="Hyderabad, Telangana, India" 
              />
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-50 p-8 lg:p-12 shadow-inner ring-1 ring-slate-100">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                  <Send size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-600">Thank you for reaching out. We'll get back to you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-teal-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">First Name</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 px-4 outline-none transition-all focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Last Name</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 px-4 outline-none transition-all focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 px-4 outline-none transition-all focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 px-4 outline-none transition-all focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-teal-500 py-4 font-bold text-white shadow-lg shadow-teal-500/30 transition-all hover:bg-teal-600 active:scale-[0.98] disabled:opacity-70"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <Send size={18} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-800">{title}</h4>
        <p className="text-slate-600">{detail}</p>
      </div>
    </div>
  );
}
