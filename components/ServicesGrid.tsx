"use client";
import { motion } from "framer-motion";
import { Cpu, Globe, FileJson, Database } from "lucide-react";

const services = [
  {
    title: "Workflow Automation",
    desc: "Seamlessly connect your disparate tools into a single, cohesive engine.",
    icon: <Cpu className="w-8 h-8" />,
    features: ["API Integration", "Event Triggers", "Error Handling"],
  },
  {
    title: "Custom Web Solutions",
    desc: "Building automation-first platforms that scale with your business needs.",
    icon: <Globe className="w-8 h-8" />,
    features: ["Next.js/React", "Real-time Dashboards", "Secure Auth"],
  },
  {
    title: "Document Intelligence",
    desc: "Extract data from PDFs and images automatically with high accuracy.",
    icon: <FileJson className="w-8 h-8" />,
    features: ["OCR Processing", "Invoice Extraction", "Auto-Tagging"],
  },
  {
    title: "Centralized Data",
    desc: "Turn spreadsheet chaos into structured, actionable SQL databases.",
    icon: <Database className="w-8 h-8" />,
    features: ["ETL Pipelines", "Data Warehousing", "Live Reporting"],
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Our Expertise</h2>
          <p className="text-4xl font-bold text-slate-900">Solving Complex Operational Bottlenecks</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">{service.desc}</p>
              <ul className="space-y-2">
                {service.features.map((f) => (
                  <li key={f} className="text-xs font-semibold text-slate-400 flex items-center gap-2">
                    <span className="w-1 h-1 bg-blue-500 rounded-full" /> {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}