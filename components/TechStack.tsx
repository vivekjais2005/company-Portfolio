"use client";
import { motion } from "framer-motion";

const tools = [
  { name: "Python", category: "Language" },
  { name: "Next.js", category: "Frontend" },
  { name: "Power Automate", category: "Low-Code" },
  { name: "Zapier", category: "Integration" },
  { name: "PostgreSQL", category: "Database" },
  { name: "n8n", category: "Workflow" },
  { name: "SAP API", category: "Enterprise" },
  { name: "Selenium", category: "Scraping" },
];

export default function TechStack() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Technology Arsenal</h2>
          <p className="text-slate-400">We leverage world-class tools to build custom automation engines.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(37, 99, 235, 0.1)" }}
              transition={{ type: "spring", stiffness: 100 }}
              className="px-8 py-6 rounded-2xl border border-slate-800 bg-slate-800/50 backdrop-blur-sm flex flex-col items-center min-w-[160px]"
            >
              <span className="text-lg font-bold">{tool.name}</span>
              <span className="text-xs text-blue-400 uppercase tracking-tighter mt-1">{tool.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}