"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Calendar, Send, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically integrate with an API or Formspree/Resend
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Left Side: Info & Trust */}
          <div className="lg:w-1/3 bg-blue-600 p-12 text-white">
            <h2 className="text-3xl font-bold mb-6">Ready to Automate?</h2>
            <p className="text-blue-100 mb-12">
              Book a 30-minute discovery session. We’ll map your process and provide a preliminary ROI estimate.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-blue-200">Email us</p>
                  <p className="font-bold">hello@autoflow.ai</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-blue-200">Schedule</p>
                  <p className="font-bold underline cursor-pointer">View Calendly</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-blue-200">Location</p>
                  <p className="font-bold">Digital First / Global</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-blue-500">
              <p className="text-sm italic text-blue-100">
                "Their initial assessment alone saved us 5 hours of manual mapping."
              </p>
              <p className="text-sm font-bold mt-2">— COO, Logistics Partner</p>
            </div>
          </div>

          {/* Right Side: The Form */}
          <div className="lg:w-2/3 p-12 bg-slate-900">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                <p className="text-slate-400">Our automation expert will reach out within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-blue-400 font-bold underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input required type="text" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Work Email</label>
                    <input required type="email" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition" placeholder="john@company.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Primary Interest</label>
                  <select className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition appearance-none">
                    <option>Workflow Automation</option>
                    <option>Custom SaaS Development</option>
                    <option>Data / ERP Integration</option>
                    <option>Productivity Add-ins</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Manual Process Challenges</label>
                  <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition" placeholder="Tell us about the spreadsheets or manual tasks you want to eliminate..."></textarea>
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all group">
                  Send Automation Request
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
                <p className="text-center text-slate-500 text-xs">No spam. Only high-value automation insights.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}