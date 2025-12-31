// components/Hero.tsx
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-slate-50 py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-6xl font-extrabold text-slate-900">
           Automating Workflows. <br/>
           <span className="text-blue-600">Eliminating Manual Effort.</span>
        </h1>
        <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-full flex items-center gap-2 mx-auto">
          Start Assessment <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}