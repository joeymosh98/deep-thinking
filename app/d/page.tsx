import Navbar from '@/components/Navbar';
import HeroD from '@/components/HeroD/HeroD';
import EmpathySection from '@/components/LandingC/EmpathySection';
import Comparison from '@/components/LandingC/Comparison';
import HowItWorks from '@/components/LandingC/HowItWorks';
import SubjectExpansion from '@/components/LandingC/SubjectExpansion';
import Pricing from '@/components/LandingC/Pricing';
import FinalCTA from '@/components/LandingC/FinalCTA';
import Footer from '@/components/Footer';

export default function HomeD() {
  return (
    <main className="relative">
      <Navbar />
      <HeroD />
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
