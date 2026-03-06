"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechFeatures from "@/components/templates/tech-features";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechOverview from "@/components/templates/tech-overview";
import SuiteHero from "@/components/templates/suite-hero";

interface AiSkinAnalysisPageClientProps {
  dict: any;
  locale: string;
}

const AiSkinAnalysisPageClient = ({ dict, locale }: AiSkinAnalysisPageClientProps) => {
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
        suiteName="AI Skin Analysis"
        title="Get comprehensive AI-powered skin analysis"
        description="Analyze your skin condition with advanced AI technology. Get detailed insights about your skin health, concerns, and recommendations for improvement."
        image="/images/tech/ai-skin-analysis.png"
        dict={dict}
        locale={locale}
      />
      <TechOverview
        techName="AI Skin Analysis"
        whatIsText="AI Skin Analysis is a sophisticated technology that uses computer vision and machine learning to analyze your skin condition comprehensively. It examines various skin parameters including texture, tone, moisture levels, and identifies specific concerns like acne, wrinkles, or pigmentation."
        whyMattersText="This technology provides objective, detailed insights about your skin health that might not be visible to the naked eye. It helps dermatologists make more accurate diagnoses, enables personalized skincare recommendations, and tracks skin improvement over time."
        imageUrl="/images/tech/ai-skin-analysis.png"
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
      <TechCTA techName="AI Skin Analysis" dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default AiSkinAnalysisPageClient;

