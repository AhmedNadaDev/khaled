"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechFeatures from "@/components/templates/tech-features";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import DynamicHero from "../../sections/DynamicHero";

interface SkincareAssistantPageClientProps {
  dict: any;
  locale: string;
}

const SkincareAssistantPageClient = ({
  dict,
  locale,
}: SkincareAssistantPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#000] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <DynamicHero
        title="Smart Guidance for Healthier, Glowing Skin"
        description="An intelligent AI-powered assistant that helps users identify their skin needs, recommend tailored routines, and connect them seamlessly to your product catalog."
        imageUrl="/images/gate/ai-assistant/skincare assistant/hero1.png"
        gateName="AI Skincare"
        gateType="Assistant"
        gateColor="#51F7A1"
        dict={dict}
        locale={locale}
        // bgImage="/images/gate/ai-assistant/skincare assistant/bg1.jpg"
      />
      <TechFeatures
        image="/images/gate/ai-assistant/skincare assistant/Fire.png"
        dict={dict}
        locale={locale}
        customTitleBackground="linear-gradient(90deg, #010B07 0%, #05804A 40.38%, #010B07 80%)"
        leftColumnFeatures={[
          {
            title: "Personalized Routine Builder",
            description:
              "Creates skincare regimens tailored to skin type, concerns, and lifestyle",
          },
          {
            title: "Ingredient Education",
            description:
              "Explains the benefits (and cautions) of key ingredients in simple, friendly language",
          },
          {
            title: "Analytics Dashboard",
            description:
              "Provides insights into customer preferences, common concerns, and trending skincare needs",
          },
        ]}
        rightColumnFeatures={[
          {
            title: "Smart Product Matching",
            description:
              "Recommends products directly from your catalog, mapped to each user’s unique needs",
          },
          {
            title: "Interactive Support",
            description:
              "Engages users in real-time through voice or chat, just like talking to a professional consultant",
          },
          {
            title: "Inclusive & Adaptive",
            description:
              "Built to cater to diverse skin tones, types, and concerns across global audiences",
          },
        ]}
      />

      {/* About Line Image with Fade Effect */}
      {/* <div className="mt-16 flex justify-center">
        <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-xl">
          <img
            src="/images/line.png"
            alt="About line decoration"
            className="h-auto w-full rounded-xl object-cover shadow-[0_0_50px_10px_rgba(0,0,0,0.7)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
              WebkitMaskComposite: "intersect",
              maskImage:
                "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
              maskComposite: "intersect",
            }}
          />
        </div>
      </div> */}

      <TechBenefits
        benefitCardBgColor="via-[#05804A]/50"
        customTitleBackground="linear-gradient(90deg, #010B07 0%, #05804A 51.38%, #010B07 100%)"
        dict={dict}
        locale={locale}
        image="/images/gate/ai-assistant/skincare assistant/item1.png"
      />
      <TechCTA
        techName="Skincare Assistant"
        bgColor="#51F7A1"
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection
        dict={dict}
        locale={locale}
        accentColor="#1DE483"
        customBg="#000"
        title="Are You Ready To Launch AI Powered Assistant?"
        subtitle="SDKs and plugins for smooth integration in websites  & mobile applications whether you’re running an online store or a mobile app,  we’ve got you covered."
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default SkincareAssistantPageClient;
