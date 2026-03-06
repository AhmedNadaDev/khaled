"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechFeatures from "@/components/templates/tech-features";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import SuiteHero from "@/components/templates/suite-hero";
import DynamicHero from "../../sections/DynamicHero";
import { MessageCircleHeart } from "lucide-react";

interface MakeupAndSkincareAssistantPageClientProps {
  dict: any;
  locale: string;
}

const MakeupAndSkincareAssistantPageClient = ({
  dict,
  locale,
}: MakeupAndSkincareAssistantPageClientProps) => {
  const isRTL = locale === "ar";

  const benefits = [
    {
      icon: MessageCircleHeart,
      title: "Boost Engagement & Interaction",
      desc: "Keep shoppers active and interacting longer with immersive experiences.",
    },
    {
      icon: MessageCircleHeart,
      title: "Increase Conversions & Sales",
      desc: "Guide customers toward the right products, reducing friction in decision-making.",
    },
    {
      icon: MessageCircleHeart,
      title: "Build Trust & Emotional Connection",
      desc: "Provide expert-like advice that feels personal and caring.",
    },
  ];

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
        title="Your Virtual Beauty Expert  Smarter Guidance"
        description="A next-generation AI-powered beauty advisor that helps users discover the perfect makeup products and skincare routines, All through intelligent voice or text interactions."
        imageUrl="/images/gate/ai-assistant/makeup-and-skincare-assistant/hero1.png"
        gateName="AI Beauty"
        gateType="Assistant"
        gateColor="#51F7A1"
        dict={dict}
        locale={locale}
        // bgImage="/images/gate/ai-assistant/makeup-and-skincare-assistant/bg1.jpg"
      />
      <TechFeatures
        image="/images/gate/ai-assistant/makeup-assistant/Fire.png"
        dict={dict}
        locale={locale}
        customTitleBackground="linear-gradient(90deg, #010B07 0%, #05804A 40.38%, #010B07 80%)"
        leftColumnFeatures={[
          {
            title: "Dual Expertise: Makeup + Skincare",
            description:
              "One intelligent assistant for both cosmetic and skincare journeys",
          },
          {
            title: "Personalized Routine Builder",
            description:
              "Tailored skincare regimens based on skin type, concerns, and lifestyle",
          },
          {
            title: "Ingredient & Product Education",
            description:
              "Explains product benefits and key ingredients in clear, user-friendly language",
          },
        ]}
        rightColumnFeatures={[
          {
            title: "Voice & Text Interaction",
            description:
              "Engage users naturally through conversational guidance",
          },
          {
            title: "Smart Shade & Product Matching",
            description:
              "Recommends the right foundation, lipstick, or concealer — mapped to unique skin tone and features",
          },
          {
            title: "Seamless E-Commerce Integration",
            description:
              "Connects recommendations directly to your product catalog",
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
        image="/images/gate/ai-assistant/makeup-and-skincare-assistant/item1.png"
        Data={benefits}
      />
      <TechCTA
        techName="AI Beauty"
        title="Who is this technology built for?"
        description="Beauty brands, skincare companies, cosmetic retailers, luxury e-commerce platforms, salons, clinics, and beauty tech providers that want to offer intelligent, holistic beauty journeys."
        dict={dict}
        locale={locale}
        bgColor="#51F7A1"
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

export default MakeupAndSkincareAssistantPageClient;
