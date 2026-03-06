"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechFeatures from "@/components/templates/tech-features";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechOverview from "@/components/templates/tech-overview";
import SuiteHero from "@/components/templates/suite-hero";

interface AiSkinSimulationPageClientProps {
  dict: any;
  locale: string;
}

const AiSkinSimulationPageClient = ({ dict, locale }: AiSkinSimulationPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div 
      className={`min-h-screen bg-nova-dark text-nova-text-light ${isRTL ? 'rtl' : 'ltr'}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left"
      }}
    >
      <div className="absolute inset-0 w-full h-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName="AI Skin Simulation"
        title="Simulate and visualize skin transformations"
        description="Experience AI-powered skin simulation technology. See how skincare and treatment results would look on your skin before making decisions."
        image="/images/tech/ai-skin-simulation.png"
        dict={dict}
        locale={locale}
      />
      <TechOverview
        techName="AI Skin Simulation"
        whatIsText="AI Skin Simulation is an advanced technology that uses artificial intelligence to simulate and visualize how different skincare products, treatments, and procedures would affect your skin. It provides realistic previews of potential results before you make any decisions."
        whyMattersText="This technology helps you make informed decisions about skincare investments, reduces the risk of adverse reactions, and allows you to explore different treatment options safely. It's particularly valuable for cosmetic procedures, skincare routines, and product selection."
        imageUrl="/images/tech/ai-skin-simulation.png"
        dict={dict}
        locale={locale}
      />
      <TechFeatures image="/images/Fire2.png" dict={dict} locale={locale} />
      
      {/* About Line Image with Fade Effect */}
      <div className="flex justify-center mt-16">
        <div className="relative overflow-hidden rounded-xl w-full max-w-6xl mx-auto">
          <img 
            src="/images/line.png" 
            alt="About line decoration" 
            className="w-full h-auto object-cover rounded-xl shadow-[0_0_50px_10px_rgba(0,0,0,0.7)]"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)',
              WebkitMaskComposite: 'intersect',
              maskImage: 'linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)',
              maskComposite: 'intersect'
            }}
          />
        </div>
      </div>
      
      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA techName="AI Skin Simulation" dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default AiSkinSimulationPageClient;

