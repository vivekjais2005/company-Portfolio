"use client";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Audit",
    desc: "We map your current workflows, identify bottlenecks, and calculate potential ROI.",
  },
  {
    number: "02",
    title: "Proof of Concept (PoC)",
    desc: "A rapid, low-risk pilot to prove technical feasibility and business value.",
  },
  {
    number: "03",
    title: "Production Build",
    desc: "Full-scale development, robust testing, and secure deployment of the automation.",
  },
  {
    number: "04",
    title: "Scale & Optimize",
    desc: "Ongoing monitoring, maintenance, and expansion to new workflows.",
  },
];

export default function EngagementProcess() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-20 text-center">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-3">The Roadmap</h2>
          <p className="text-4xl font-bold">Our Proven Path to Automation</p>
        </div>

        <div className="relative">
          {/* The Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-700"></div>

          <div className="grid md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col md:items-center text-center md:text-center relative group"
              >
                {/* Numbered Circle */}
                <div className="w-24 h-24 bg-slate-800 border-4 border-slate-900 rounded-full flex items-center justify-center text-3xl font-black text-blue-500 mb-8 shadow-xl group-hover:border-blue-500 group-hover:text-white group-hover:bg-blue-600 transition-all duration-300 relative z-20">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}