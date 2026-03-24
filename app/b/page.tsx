import Navbar from '@/components/Navbar';
import HeroB from '@/components/HeroB/HeroB';
import SocialProofBar from '@/components/LandingB/SocialProofBar';
import EmpathySection from '@/components/LandingB/EmpathySection';
import HowItWorks from '@/components/LandingB/HowItWorks';
import ResourceGrid from '@/components/LandingB/ResourceGrid';
import Comparison from '@/components/LandingB/Comparison';
import SubjectExpansion from '@/components/LandingB/SubjectExpansion';
import Pricing from '@/components/LandingB/Pricing';
import FinalCTA from '@/components/LandingB/FinalCTA';
import Footer from '@/components/Footer';

export default function HomeB() {
  return (
    <main className="relative">
      <Navbar />
      <HeroB />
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
