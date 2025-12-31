"use client";
import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, BarChart } from "lucide-react";

const approachSteps = [
  {
    title: "Understand",
    desc: "We deep-dive into your manual workflows to find hidden bottlenecks.",
    icon: <Search className="w-6 h-6" />,
  },
  {
    title: "Identify",
    desc: "We pinpoint high-ROI opportunities where automation saves the most time.",
    icon: <Lightbulb className="w-6 h-6" />,
  },
  {
    title: "Implement",
    desc: "We build scalable, maintainable bots and APIs that do the heavy lifting.",
    icon: <Rocket className="w-6 h-6" />,
  },
  {
    title: "Measure",
    desc: "We track performance and ROI to ensure the solution grows with you.",
    icon: <BarChart className="w-6 h-6" />,
  },
];

export default function AboutUs() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Company Philosophy */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">
              Moving Beyond <br />
              <span className="text-blue-600 italic">Spreadsheet-Driven Chaos</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              We started with a simple observation: most businesses are held back by repetitive, error-prone manual tasks. 
              Teams spend hours copy-pasting data between systems, leading to "spreadsheet chaos."
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our mission is to centralize your data, improve reporting, and enable smarter decisions through 
              **automation-first thinking.** We don't just build software; we build freedom.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-blue-600 rounded-3xl p-8 text-white shadow-2xl"
          >
            <div className="absolute -top-6 -left-6 bg-white text-blue-600 p-4 rounded-2xl shadow-lg font-bold">
              The Vision
            </div>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-6 h-6 bg-blue-400 rounded-full flex-shrink-0 flex items-center justify-center">✓</div>
                <div>
                  <h4 className="font-bold">Centralized Data</h4>
                  <p className="text-blue-100 text-sm">One source of truth, zero manual entries.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-6 h-6 bg-blue-400 rounded-full flex-shrink-0 flex items-center justify-center">✓</div>
                <div>
                  <h4 className="font-bold">Real-time Reporting</h4>
                  <p className="text-blue-100 text-sm">Live dashboards instead of weekly manual reports.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-6 h-6 bg-blue-400 rounded-full flex-shrink-0 flex items-center justify-center">✓</div>
                <div>
                  <h4 className="font-bold">Scalable Growth</h4>
                  <p className="text-blue-100 text-sm">Processes that run themselves while you scale.</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Our Approach (Process) */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-4">Our 4-Step Approach</h3>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>
        
        

        <div className="grid md:grid-cols-4 gap-8">
          {approachSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                {step.icon}
              </div>
              <h4 className="text-xl font-bold mb-2">{step.title}</h4>
              <p className="text-slate-500 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}