// app/page.tsx
import Navbar from '@/components/Navbar';
import Hero from '@/components/HeroSection';
import ServicesGrid from '@/components/ServicesGrid';
import TechStack from '@/components/TechStack';
import IndustryVerticals from '@/components/IndustryVerticals';
import EngagementProcess from '@/components/EngagementProcess';
import CaseStudyGallery from '@/components/CaseStudyGallery';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Hero Section: First Impression */}
      <Hero />

      {/* 3. Services: What problems do we solve? */}
      <ServicesGrid />

      {/* 4. Tech Stack: The tools we use */}
      <TechStack />

      {/* 5. Process: How we work (The Roadmap) */}
      <EngagementProcess />

      {/* 6. Industries: Where we apply our expertise */}
      <IndustryVerticals />

      {/* 7. Success Stories: Proof of ROI (Using the preview gallery) */}
      <CaseStudyGallery />

      {/* 8. Lead Generation: Final Call to Action */}
      <ContactSection />

      {/* 9. Global Footer */}
      <Footer />
    </main>
  );
}