// components/CaseStudyCard.tsx
export const CaseStudyCard = ({ title, impact, client }: any) => (
  <div className="bg-slate-900 text-white p-8 rounded-2xl">
    <span className="text-blue-400 font-mono text-sm uppercase tracking-widest">{client}</span>
    <h3 className="text-2xl font-bold mt-2 mb-4">{title}</h3>
    <div className="flex items-center gap-4 text-blue-200">
      <span className="text-3xl font-bold">{impact}</span>
      <span className="text-sm leading-tight">Increase in <br/> Operational Velocity</span>
    </div>
    <button className="mt-8 text-white border-b border-white hover:text-blue-400 hover:border-blue-400 transition">Read Full Report</button>
  </div>
);