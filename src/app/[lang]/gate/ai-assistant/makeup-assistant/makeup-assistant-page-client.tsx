"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechFeatures from "@/components/templates/tech-features";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import SuiteHero from "@/components/templates/suite-hero";
import DynamicHero from "../../sections/DynamicHero";

interface MakeupAssistantPageClientProps {
  dict: any;
  locale: string;
}

const MakeupAssistantPageClient = ({
  dict,
  locale,
}: MakeupAssistantPageClientProps) => {
  const isRTL = locale === "ar";

  const benefits = [
    {
      title: "Boost Engagement & Interaction",
      desc: "Keep shoppers active and interacting longer with immersive experiences.",
    },
    {
      title: "Increase Conversions & Sales",
      desc: "Guide customers toward the right products, reducing friction in decision-making.",
    },
    {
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
        title="Your Smart Beauty Advisor, Anytime, Anywhere"
        description="An intelligent virtual avatar that guides shoppers with real-time advice, tailored recommendations, and seamless navigation, making beauty shopping smarter and more personal."
        imageUrl="/images/gate/ai-assistant/makeup-assistant/hero1.png"
        gateName="AI Makeup"
        gateType="Assistant"
        gateColor="#51F7A1"
        dict={dict}
        locale={locale}
        // bgImage="/images/gate/ai-assistant/makeup-assistant/bg1.jpg"
      />
      <TechFeatures
        image="/images/gate/ai-assistant/makeup-assistant/Fire.png"
        dict={dict}
        locale={locale}
        customTitleBackground="linear-gradient(90deg, #010B07 0%, #05804A 40.38%, #010B07 80%)"
        leftColumnFeatures={[
          {
            title: "Conversational AI Advisor",
            description:
              "Engages customers through text or voice, just like a real beauty consultant.",
          },
          {
            title: "Seamless Product Navigation",
            description:
              "Guides users through your beauty catalog quickly and intuitively.",
          },
          {
            title: "Omnichannel Experience",
            description:
              "Available across web, mobile apps, kiosks, and in-store smart screens.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: "Smart Product Recommendations",
            description:
              "Delivers tailored product suggestions based on customer needs and preferences.",
          },
          {
            title: "Premium Visual Interface",
            description:
              "A glamorous, interactive avatar that elevates your brand’s digital experience.",
          },
          {
            title: "Inclusive & Scalable",
            description:
              "Designed to support diverse users, product lines, and global audiences.",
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
        image="/images/gate/ai-assistant/makeup-assistant/item1.png"
        Data={benefits}
      />
      <TechCTA
        techName="AI Perfumes"
        title="Who is this technology built for?"
        description="Beauty & cosmetic brands, online beauty retailers, salons, aesthetic clinics, e-commerce platforms, and beauty tech providers that want to deliver personalized, interactive, and intelligent shopping journeys."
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

export default MakeupAssistantPageClient;
