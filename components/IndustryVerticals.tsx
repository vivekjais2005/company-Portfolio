"use client";
import { motion } from "framer-motion";
import { Stethoscope, Truck, Landmark, Users, ShoppingCart, Factory } from "lucide-react";

const industries = [
  {
    title: "Healthcare",
    icon: <Stethoscope className="w-8 h-8" />,
    snippet: "Patient Record Sync",
    useCase: "Automating data transfer between EHR systems and billing platforms to reduce claim denials.",
    color: "bg-rose-50 text-rose-600",
  },
  {
    title: "Logistics & Supply Chain",
    icon: <Truck className="w-8 h-8" />,
    snippet: "Invoice & BoL Processing",
    useCase: "Extracting data from scanned Bills of Lading and invoices, auto-updating ERP inventory.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Finance & Banking",
    icon: <Landmark className="w-8 h-8" />,
    snippet: "Regulatory Reporting",
    useCase: "Consolidating data from 10+ sources into compliant monthly reports with audit trails.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "HR & Staffing",
    icon: <Users className="w-8 h-8" />,
    snippet: "Onboarding Orchestration",
    useCase: "Triggering account creation, equipment ordering, and training emails from a single form.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "E-Commerce",
    icon: <ShoppingCart className="w-8 h-8" />,
    snippet: "Order Mgt. & Returns",
    useCase: "Automating return label generation and updating inventory across Shopify and warehouse WMS.",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Manufacturing",
    icon: <Factory className="w-8 h-8" />,
    snippet: "Quality QA Automation",
    useCase: "Connecting IoT sensor data directly to quality control dashboards for real-time alerts.",
    color: "bg-slate-50 text-slate-600",
  },
];

export default function IndustryVerticals() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Specialized Industry Expertise</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            We understand the unique regulatory and operational challenges across key sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                {item.snippet}
              </p>
              
              {/* The Reveal on Hover */}
              <div className="absolute inset-0 bg-slate-900/95 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-8 flex flex-col justify-center">
                <span className="text-blue-400 font-bold text-sm uppercase mb-2">The Use Case</span>
                <p className="text-white leading-relaxed">
                  {item.useCase}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}