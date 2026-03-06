"use client";

import AITechBenefitsSection from "../sections/AITechBenefitsSection";
import AITechDemoSection from "../sections/AITechDemoSection";
import AITechFeaturesSection from "../sections/AITechFeaturesSection";
import AITechIndustriesSection from "../sections/AITechIndustriesSection";
import AITechReadySection from "../sections/AITechReadySection";
import AITechSmartSolutionsSection from "../sections/AITechSmartSolutionsSection";
import AiGateHeroSection from "../sections/AiGateHeroSection";
import { Footer } from "@/components/templates/footer";
import IndustriesSection from "../sections/IndustriesSection";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";

// import AITechSolutionsSection from "../sections/AITechSolutionsSection";

interface AITechPageClientProps {
  dict: any;
  locale: string;
}

export default function AITechPageClient({
  dict,
  locale,
}: AITechPageClientProps) {
  const isRTL = locale === "ar";

  const defaultIndustries = [
    {
      id: 0,
      title:
        locale === "en" ? "Beauty & Cosmetics" : "الجمال ومستحضرات التجميل",
      // icon: Palette,
      icon: "/svgs/body-soap.svg",
      description:
        "Empower beauty brands, makeup retailers, and skincare companies with AI-powered tools that analyze skin tone, type, and concerns, while recommending the most suitable products. Customers can preview skincare outcomes virtually",
      image: "/images/gate/ai-tech/Image (8).png",
      glowColor: "#4AA0F7",
    },
    {
      id: 1,
      title: "E-Commerce Platforms",
      // icon: ShoppingCart,
      icon: "/svgs/shopping-cart.svg",
      description:
        "Empower your online store with AI-powered intelligence that understands customer needs, predicts preferences, and delivers tailored product recommendations. By combining advanced analytics with personalized experiences.",
      image: "/images/gate/ai-tech/Image (9).png",
      glowColor: "#F2FF00",
    },
    {
      id: 2,
      title: "Jewelry & Accessories",
      // icon: Gem,
      icon: "/svgs/pendant.svg",
      description:
        "Reimagine how customers discover and explore jewelry and accessories with AI-driven tools. By analyzing facial structure and personality cues, AI suggests pieces that complement each individual uniquely. Customers can also search and find pieces from your catalog",
      image: "/images/gate/ai-tech/Image (10).png",
      glowColor: "#05C76C",
    },
    {
      id: 3,
      title: "Cosmetic Clinics & Aesthetic Centers",
      // icon: Store,
      icon: "/svgs/building.svg",
      description:
        "Reassure patients and clients with AI-powered visualizations of treatments and product outcomes. From skincare procedures to aesthetic enhancements, clinics can provide clear, personalized previews that build trust, reduce uncertainty.",
      image: "/images/gate/ai-tech/Image (11).png",
      glowColor: "#EC9F06",
    },
    {
      id: 4,
      title: "Eyewear & Fashion Brands",
      // icon: Store,
      icon: "/svgs/dress.svg",
      description:
        "Transform how customers shop for eyewear and fashion accessories with AI-powered tools that analyze face shape, style preferences, and personality traits to deliver spot-on recommendations, ensuring a perfect balance of fit, comfort.",
      image: "/images/gate/ai-tech/Image (12).png",
      glowColor: "#A44C58",
    },
  ];

  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#000d0d] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="absolute justify-self-center" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <AiGateHeroSection
        imageUrl="/images/hero/ai-tech.png"
        gateName="AI Tech"
        gateType="Gate"
        title="Artificial Intelligence for Beauty ,Smarter Choices and Perfect Matches"
        description="Transform customer journeys with AI-powered beauty tech that delivers real-time skin analysis, personalized product matching, and virtual try-ons, boosting engagement and sales"
        gateColor="#1DE4D0"
        withNavBar={false}
        variantColor1="orange"
        variantColor2="gradient1"
        dict={dict}
        locale={locale}
      />
      <AITechDemoSection dict={dict} locale={locale} />
      {/* <AITechSolutionsSection dict={dict} locale={locale} /> */}
      <AITechSmartSolutionsSection dict={dict} locale={locale} />
      <AITechFeaturesSection dict={dict} locale={locale} />

      {/* Features Image Section */}
      <section className="bg-black">
        <div className="relative w-full overflow-hidden">
          <img
            src="/images/Features-ai-tech.png"
            alt="AI Tech Features"
            className="h-auto w-full object-contain"
            style={{
              userSelect: "none",
              WebkitUserSelect: "none",
              MozUserSelect: "none",
              msUserSelect: "none",
              pointerEvents: "none",
              WebkitMaskImage:
                "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
              WebkitMaskComposite: "intersect",
              maskImage:
                "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
              maskComposite: "intersect",
            }}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            draggable={false}
          />
        </div>
      </section>

      <AITechBenefitsSection dict={dict} locale={locale} />
      {/* <AITechIndustriesSection dict={dict} locale={locale} /> */}
      <IndustriesSection
        dict={{
          industries: {
            title:
              dict?.arHome?.industries?.title?.replace("Serve", "") ??
              "Industries We ",
            titleHighlight: "Serve",
            subtitle:
              locale === "ar"
                ? "يمكن تطبيق منصة AI Tech Gate عبر صناعات متعددة في مجالات الجمال والبيع بالتجزئة، مما يساعد العلامات التجارية على تقديم تجارب تفاعلية وقوية بالذكاء الاصطناعي."
                : "AI Tech Gate can be applied across multiple industries in beauty and retail, helping brands provide interactive, AI-powered experiences.",
            // ctaButton:
            //   dict?.arHome?.industries?.ctaButton ?? "Start my business now",
          },
        }}
        locale={locale}
        industries={defaultIndustries}
        titlePosition="top"
        highlightColor="#1DE4D0"
        showCTAButton={false}
        bgColor="#000f0f"
      />
      <TechLaunchSection
        customBg="#000d0d"
        accentColor="#1DE4D0"
        dict={dict}
        locale={locale}
        title="Are You Ready To Launch AI Tech Gate?"
        subtitle="SDKs and plugins for smooth integration in websites  & mobile applications whether you’re running an online store or a mobile app,  we’ve got you covered."
        withStars={false}
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
