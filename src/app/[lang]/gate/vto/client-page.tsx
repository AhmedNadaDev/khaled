"use client";

import BenefitsSection from "../sections/BenefitsSection";
import DemoSection from "../sections/DemoSection";
import FeaturesSection from "../sections/FeaturesSection";
import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import HeroSection from "../sections/HeroSection";
import IndustriesSection from "../sections/IndustriesSection";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface VTOGateClientPageProps {
  dict: any;
  locale: string;
}

export default function VTOGateClientPage({
  dict,
  locale,
}: VTOGateClientPageProps) {
  return (
    <div className="text-nova-text-light min-h-screen bg-[#05142A]">
      <NovaGatesNavbar dict={dict} locale={locale} />
      <HeroSection dict={dict.gates} locale={locale} />
      <DemoSection dict={dict.gates} locale={locale} />
      <FeaturesSection dict={dict.visualizationTechFeature} locale={locale} />

      {/* Features Section Image - Full Width with Mask Fade */}
      <div className="relative w-full">
        {/* --- NEW GLOW EFFECT --- 
            Positioned centered at the top of the image container.
            It bleeds upwards into the FeaturesSection and downwards onto the Image.
        */}
        <div className="pointer-events-none absolute -top-[450px] right-0 z-10 h-[400px] w-full max-w-[800px] rounded-full bg-[#4AA0F7] opacity-20 blur-[120px]"></div>

        {/* Desktop Image */}
        <img
          src="/images/Features section (6).png"
          alt="Features Section"
          className="relative z-0 hidden h-auto w-full object-cover md:block"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)",
            WebkitMaskComposite: "intersect",
            maskImage:
              "linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />

        {/* Mobile Image */}
        <img
          src="/images/Features-section.png"
          alt="Features Section"
          className="relative z-0 block h-auto w-full object-cover md:hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)",
            WebkitMaskComposite: "intersect",
            maskImage:
              "linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
      </div>

      <BenefitsSection dict={dict.gates.vto} locale={locale} />
      <IndustriesSection
        bgColor="#05142A"
        subtitle={
          locale === "ar"
            ? "بوابة تجربة المكياج الافتراضية قابلة للتكيف عبر صناعات متعددة، مما يساعد العلامات التجارية على تقديم تجارب تفاعلية (جرب قبل الشراء)"
            : "VTO gate is adaptable across multiple industries, helping brands deliver interactive, try-before-you-buy experiences"
        }
        dict={dict.gates.vto}
        locale={locale}
        highlightColor="#FAFAFA"
      />
      <TechLaunchSection
        customBg="#05142A"
        dict={dict}
        locale={locale}
        button={
          <>
            <GradientButton variant="gradient2" className="hidden sm:block">
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
            <GradientButton variant="gradient2" className="sm:hidden" fullWidth={true}>
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
          </>
        }
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
