import Header from '@/components/Header';
import Hero from '@/components/Hero';
import LeadGen from '@/components/LeadGen';
import Ribbon from '@/components/Ribbon';
import Clients from '@/components/Clients';
import Story from '@/components/Story';
import Process from '@/components/Process';
import Architecture from '@/components/Architecture';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import MidCTA from '@/components/MidCTA';
import FAQ from '@/components/FAQ';
import Team from '@/components/Team';
import About from '@/components/About';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import Modals from '@/components/Modals';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <LeadGen />
        <Ribbon 
          items={[
            "While You Sleep, Your Engine Works",
            "14-Day Deployment",
            "Built for Nigeria's Real Conditions",
            "Pharmacist-Grade Precision",
            "Revenue Captured 24/7",
            "Demand → Capture → Multiply"
          ]} 
        />
        <Clients />
        <Story />
        <Process />
        <Architecture />
        <Ribbon 
          items={[
            "Viral Reels Factory",
            "Revenue Engine™",
            "AI Commercial Videos",
            "WhatsApp Automation",
            "VSL Generator",
            "Content Retainer",
            "White-Label Agency"
          ]}
          reverse={true}
          duration="35s"
          borderTop={false}
        />
        <Services />
        <Pricing />
        <MidCTA />
        <FAQ />
        <Team />
        <About />
      </main>
      <Footer />
      <FloatingElements />
      <Modals />
    </div>
  );
}
