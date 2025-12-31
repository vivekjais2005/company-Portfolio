// app/contact/page.tsx
export default function Contact() {
  return (
    <div className="pt-32 max-w-4xl mx-auto px-4 pb-20">
      <div className="bg-white border rounded-3xl p-10 shadow-xl">
        <h2 className="text-3xl font-bold mb-2">Book an Automation Consultation</h2>
        <p className="text-slate-500 mb-8">Tell us about your manual bottlenecks.</p>
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input type="text" placeholder="Your Name" className="w-full p-4 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            <input type="email" placeholder="Business Email" className="w-full p-4 bg-slate-50 border rounded-xl" />
          </div>
          <select className="w-full p-4 bg-slate-50 border rounded-xl">
            <option>Select Automation Interest</option>
            <option>Workflow Automation</option>
            <option>Custom Dashboard/SaaS</option>
            <option>Legacy System Integration</option>
          </select>
          <textarea rows={4} placeholder="Describe the manual process you want to automate..." className="w-full p-4 bg-slate-50 border rounded-xl"></textarea>
          <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition">Send Inquiry</button>
        </form>
      </div>
    </div>
  );
}