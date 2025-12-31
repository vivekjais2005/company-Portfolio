import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { caseStudies } from "@/lib/data";
import Link from "next/link";

export default function CaseStudiesListing() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-32 pb-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-slate-900 mb-4">Our Success Stories</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Real impact through automation. See how we help companies move from chaos to systematic order.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <Link key={study.slug} href={`/case-studies/${study.slug}`} className="block group">
              <CaseStudyCard 
                title={study.title} 
                impact={study.metrics[1].value} // Grabbing the conversion or top metric
                client={study.client} 
              />
              <div className="mt-4 font-bold text-blue-600 flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Read Full Deep-Dive →
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}