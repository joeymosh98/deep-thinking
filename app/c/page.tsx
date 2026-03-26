import Navbar from '@/components/Navbar';
import HeroC from '@/components/HeroC/HeroC';
import EmpathySection from '@/components/LandingC/EmpathySection';
import Comparison from '@/components/LandingC/Comparison';
import HowItWorks from '@/components/LandingC/HowItWorks';
import SubjectExpansion from '@/components/LandingC/SubjectExpansion';
import Pricing from '@/components/LandingC/Pricing';
import FinalCTA from '@/components/LandingC/FinalCTA';
import Footer from '@/components/Footer';

export default function HomeC() {
  return (
    <main className="relative">
      <Navbar />
      <HeroC />
      <EmpathySection />
      <Comparison />
      <HowItWorks />
      <SubjectExpansion />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  );
}
