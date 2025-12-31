"use client";
import { motion } from "framer-motion";
import { ExternalLink, Clock, CheckCircle2, TrendingUp } from "lucide-react";

const caseStudies = [
    {
  title: "TechPoint: Lead Orchestration",
  client: "TechPoint CRM (Real Estate)",
  problem: "Leads scattered across sheets with a 4-hour manual response delay.",
  impact: "Instant lead engagement (<1 min)",
  roi: "35% Increase in Conversion",
  tags: ["MERN Stack", "Webhooks", "BullMQ", "Twilio"],
  color: "from-orange-500 to-red-500",
},
  {
    title: "Automated Invoice Processing",
    client: "Logistics Global Co.",
    problem: "Manual entry of 500+ invoices weekly, leading to 15% error rate.",
    impact: "85% reduction in processing time",
    roi: "Saved 40 hours/week",
    tags: ["Python", "OCR", "SAP Integration"],
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "HR Onboarding Workflow",
    client: "TechStream Inc.",
    problem: "Disconnected systems caused onboarding delays of up to 5 days.",
    impact: "Same-day onboarding enabled",
    roi: "99% Data Accuracy",
    tags: ["Power Automate", "SuccessFactors", "Teams"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "Real-time Financial Dashboard",
    client: "Nexus Finance",
    problem: "Monthly reporting took 10 days of manual data consolidation.",
    impact: "Instant, real-time insights",
    roi: "0 manual hours for reporting",
    tags: ["Node.js", "SQL", "Custom API"],
    color: "from-emerald-500 to-teal-500",
  },
];

export default function CaseStudyGallery() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3 flex items-center gap-2">
              <TrendingUp size={16} /> Success Stories
            </h2>
            <p className="text-4xl font-bold text-slate-900">
              Real Impact. Measurable Results.
            </p>
          </div>
          <button className="text-blue-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
            View All Case Studies <ExternalLink size={20} />
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100 flex flex-col"
            >
              {/* Card Header with Impact Gradient */}
              <div className={`h-3 bg-gradient-to-r ${study.color}`} />
              
              <div className="p-8 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                    {study.client}
                  </span>
                  <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                    <Clock size={20} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                  {study.title}
                </h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <div className="mt-1 text-red-400 font-bold italic text-sm underline decoration-red-200">Problem:</div>
                    <p className="text-slate-600 text-sm leading-relaxed">{study.problem}</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="mt-1 text-emerald-500 font-bold italic text-sm underline decoration-emerald-200">Impact:</div>
                    <p className="text-slate-900 font-semibold text-sm">{study.impact}</p>
                  </div>
                </div>

                {/* ROI Highlight Box */}
                <div className="bg-slate-900 rounded-2xl p-4 mb-6">
                  <div className="flex items-center gap-2 text-emerald-400 mb-1">
                    <CheckCircle2 size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">Key Result</span>
                  </div>
                  <p className="text-white font-bold text-lg">{study.roi}</p>
                </div>
              </div>

              {/* Technical Tags Footer */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-2">
                {study.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold bg-white border border-slate-200 text-slate-500 px-3 py-1 rounded-full uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}