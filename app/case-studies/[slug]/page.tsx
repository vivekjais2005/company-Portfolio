import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, Server, Terminal, Target } from "lucide-react";

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((s) => s.slug === params.slug);

  if (!study) return notFound();

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Header Section */}
      <section className="pt-32 pb-20 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-blue-400 font-bold mb-4 flex items-center gap-2">
            <Target size={16} /> {study.industry} Automation
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-10 leading-tight">
            {study.title}
          </h1>

          {/* ROI Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">{m.label}</p>
                <p className="text-3xl font-black text-white">{m.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-24 max-w-4xl mx-auto px-4">
        <div className="space-y-20">
          
          {/* Challenge */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">The Challenge</h2>
            <p className="text-xl text-slate-600 leading-relaxed">{study.challenge}</p>
          </div>

          

          {/* Solution */}
          <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <CheckCircle2 className="text-blue-600" /> The Solution
            </h2>
            <p className="text-xl text-slate-600 mb-8">{study.solution}</p>
            <ul className="grid md:grid-cols-2 gap-4">
              {study.results.map((r) => (
                <li key={r} className="flex items-center gap-3 font-semibold text-slate-800">
                  <span className="w-2 h-2 bg-blue-600 rounded-full" /> {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack & Code */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Server className="text-slate-900" /> Tech Stack & Implementation
            </h2>
            <div className="flex flex-wrap gap-2 mb-8">
              {study.techStack.map(tag => (
                <span key={tag} className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold uppercase">
                  {tag}
                </span>
              ))}
            </div>
            
            {study.codeSnippet && (
              <div className="bg-slate-900 rounded-2xl p-6 overflow-x-auto shadow-2xl">
                <div className="flex items-center gap-2 mb-4 text-slate-500 border-b border-slate-800 pb-4">
                  <Terminal size={16} /> <span className="text-xs font-mono">automation-logic.js</span>
                </div>
                <pre className="text-blue-400 font-mono text-sm leading-relaxed">
                  <code>{study.codeSnippet}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Get Similar Results</h2>
          <p className="text-xl text-blue-100 mb-10">
            Let's audit your manual workflows and see what we can automate in your first 30 days.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold hover:bg-slate-100 transition shadow-xl">
            Request an Automation Assessment
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}