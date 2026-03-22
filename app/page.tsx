import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero/Hero';
import SocialProofBar from '@/components/Landing/SocialProofBar';
import EmpathySection from '@/components/Landing/EmpathySection';
import HowItWorks from '@/components/Landing/HowItWorks';
import ResourceGrid from '@/components/Landing/ResourceGrid';
import Comparison from '@/components/Landing/Comparison';
import SubjectExpansion from '@/components/Landing/SubjectExpansion';
import Pricing from '@/components/Landing/Pricing';
import FinalCTA from '@/components/Landing/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <SocialProofBar />
      <EmpathySection />
      <HowItWorks />
      <ResourceGrid />
      <Comparison />
      <SubjectExpansion />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  );
}
