"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechFeatures from "@/components/templates/tech-features";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import SuiteHero from "@/components/templates/suite-hero";

interface PersonaEssencePageClientProps {
  dict: any;
  locale: string;
}

const PersonaEssencePageClient = ({ dict, locale }: PersonaEssencePageClientProps) => {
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
        suiteName="Persona Essence"
        title="Discover your authentic beauty essence"
        description="Uncover your unique beauty DNA and essence. Get personalized recommendations that reflect your true self and enhance your natural beauty."
        image="/images/tech/persona-essence.png"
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
      <TechCTA techName="Persona Essence" dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default PersonaEssencePageClient;

