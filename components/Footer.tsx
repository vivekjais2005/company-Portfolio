export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl tracking-tight text-slate-900">AUTO<span className="text-blue-600">FLOW</span></span>
          <span className="text-slate-400 text-sm">| © 2025 All Rights Reserved.</span>
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-blue-600 transition">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 transition">Security & Compliance</a>
          <a href="#" className="hover:text-blue-600 transition">GitHub</a>
          <a href="#" className="hover:text-blue-600 transition">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}