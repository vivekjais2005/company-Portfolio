// app/services/page.tsx
const services = [
  {
    title: "Workflow Automation",
    features: ["API-driven workflows", "Cross-platform orchestration", "Event-based triggers"],
    tech: "Python, n8n, Zapier"
  },
  {
    title: "Office Productivity",
    features: ["Custom Excel Add-ins", "Outlook Automation", "Smart Document Gen"],
    tech: "VBA, Office JS, Power Automate"
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <h2 className="text-4xl font-bold mb-12">Our Automation Pillars</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <div key={index} className="border p-10 rounded-3xl hover:bg-blue-50/50 transition group">
            <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600">{service.title}</h3>
            <ul className="space-y-3 mb-8">
              {service.features.map(f => <li key={f} className="text-slate-600 flex items-center gap-2">✓ {f}</li>)}
            </ul>
            <div className="pt-6 border-t font-mono text-sm text-blue-500">{service.tech}</div>
          </div>
        ))}
      </div>
    </div>
  );
}