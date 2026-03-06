"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechFeatures from "@/components/templates/tech-features";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import DynamicHero from "../../sections/DynamicHero";

interface PerfumeAssistantPageClientProps {
  dict: any;
  locale: string;
}

const PerfumeAssistantPageClient = ({
  dict,
  locale,
}: PerfumeAssistantPageClientProps) => {
  const isRTL = locale === "ar";

  const benefits = [
    {
      title: "Boost Engagement & Interaction",
      desc: "Encourage shoppers to explore and interact longer with fragrance journeys.",
    },
    {
      title: "Increase Conversions & Sales",
      desc: "Simplify decision-making and guide users to purchase with confidence.",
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
        title="Your Smart Guide to  Fragrance Journeys"
        description="An intelligent virtual fragrance advisor that guides shoppers via voice or text to discover scents by mood, notes, and occasion, personalized, instantly shoppable, and built for your platform."
        imageUrl="/images/gate/ai-assistant/perfume-assistant/hero1.png"
        gateName="AI Perfumes"
        gateType="Assistant"
        gateColor="#51F7A1"
        dict={dict}
        locale={locale}
        // bgImage="/images/gate/ai-assistant/perfume-assistant/bg1.jpg"
      />
      <TechFeatures
        image="/images/gate/ai-assistant/perfume-assistant/Fire.png"
        dict={dict}
        locale={locale}
        customTitleBackground="linear-gradient(90deg, #010B07 0%, #05804A 40.38%, #010B07 80%)"
        leftColumnFeatures={[
          {
            title: "AI-Powered Scent Recommender",
            description:
              "Matches users to perfumes based on mood, style, or occasion.",
          },
          {
            title: "Seamless Catalog Integration",
            description:
              "Connects recommendations directly to your SKUs for quick checkout",
          },
          {
            title: "Omnichannel Ready",
            description:
              "Available across websites, mobile apps, kiosks, and in-store smart mirrors",
          },
        ]}
        rightColumnFeatures={[
          {
            title: "Interactive Q&A Guidance",
            description:
              "Conversations that feel like speaking with a fragrance expert.",
          },
          {
            title: "Inclusive & Global",
            description:
              "Adapts to diverse preferences, cultures, and fragrance families worldwide",
          },
          {
            title: "Analytics Dashboard",
            description:
              "Provides insights into customer preferences and trending fragrance",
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
        image="/images/gate/ai-assistant/perfume-assistant/item1.png"
        Data={benefits}
      />
      <TechCTA
        techName="AI Perfumes"
        title="Who is this technology built for?"
        description="Perfume houses, fragrance retailers, luxury e-commerce platforms, and lifestyle brands looking to transform scent shopping into personalized, unforgettable experiences."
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

export default PerfumeAssistantPageClient;
