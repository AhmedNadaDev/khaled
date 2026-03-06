"use client";
import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import { Footer } from "@/components/templates/footer";
import AiPoweredAssistantHeroSection from "../sections/AiPoweredAssistantHeroSection";
import AIPoweredAssistantGateHub from "../sections/AIPoweredAssistantGateHub";
import AIPoweredAssistantFeaturesSection from "../sections/AIPoweredAssistantFeaturesSection";
import AIPoweredAssistantSolutionsSection from "../sections/AIPoweredAssistantSolutionsSection";
import AIPoweredAssistantSolutionsGridSection from "../sections/AIPoweredAssistantSolutionsGridSection";
import AICustomIndustryAssistantSection from "../sections/AICustomIndustryAssistantSection";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import AiPoweredAssistantBenefitsSection from "../sections/AiPoweredAssistantBenefitsSection";
import IndustriesSection from "../sections/IndustriesSection";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AiPoweredAssistantPage(props: PageProps) {
  const { lang } = await props.params;

  const locale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("locale:", locale);

  const dict = await getDictionary(locale);

  const defaultIndustries = [
    {
      id: 0,
      title: locale === "en" ? "Beauty & Cosmetics" : "مستحضرات التجميل",
      // icon: Palette,
      icon: "/svgs/couch.svg",
      description:
        "Revolutionize the beauty shopping experience with AI that acts like a personal advisor, recommending makeup products, skincare routines, and perfume matches tailored to each customer’s goals, preferences, and lifestyle. From education to purchase, it guides users every step of the way, creating more confident and satisfied buyers.",
      image: "/images/gate/AI Powered Assistant/col1.png",
      glowColor: "#4AA0F7",
    },
    {
      id: 1,
      title: "Customer Service",
      // icon: ShoppingCart,
      icon: "/svgs/shopping-cart.svg",
      description:
        "Upgrade support systems with AI that handles customer queries instantly and efficiently. Whether it’s answering FAQs, resolving concerns, or offering multilingual assistance around the clock, the AI assistant ensures faster response times, improved satisfaction, and a consistent brand experience across every touchpoint.",
      image: "/images/gate/AI Powered Assistant/col2.png",
      glowColor: "#1DE483",
    },
    {
      id: 2,
      title: "E-Commerce & Retail",
      // icon: Gem,
      icon: "/svgs/hammer.svg",
      description:
        "Empower online and offline shopping with AI that delivers intelligent product suggestions, detailed information, and guided catalog navigation. By helping customers discover, compare, and choose the right products, it increases conversions, reduces return rates, and builds long-term brand loyalty.",
      image: "/images/gate/AI Powered Assistant/col3.png",
      glowColor: "#F7EC6F",
    },
    {
      id: 3,
      title: "Cross-Industry Solutions",
      // icon: Store,
      icon: "/svgs/couch.svg",
      description:
        "Beyond beauty and retail, our AI adapts to virtually any industry — from fashion, jewelry, and luxury retail to healthcare, banking, hospitality, and more. With customizable knowledge bases, voice and text interactions, and industry-specific workflows, it seamlessly integrates into your business model, helping you engage, educate, and serve your customers with accuracy and ease.",
      image: "/images/gate/AI Powered Assistant/col4.png",
      glowColor: "#A44C58",
    },
  ];

  return (
    <section className={`bg-nova-dark`}>
      <AiPoweredAssistantHeroSection
        imageUrl="/images/gate/AI Powered Assistant/hero.png"
        gateName={
          locale === "en"
            ? "AI Powered Assistant"
            : "مساعد مدعوم بالذكاء الاصطناعي"
        }
        title={
          locale === "en"
            ? "Upgrade Navigation, Shopping and Customer Service with AI – Smarter Choices, Faster Decisions"
            : "حسّن تجربة التصفح والتسوق وخدمة العملاء باستخدام الذكاء الاصطناعي – خيارات أذكى، قرارات أسرع"
        }
        description={
          locale === "en"
            ? "Transform customer journeys with an AI-powered virtual assistant that delivers real-time recommendations, voice-guided navigation, and hyper-personalized support, boosting engagement and sales."
            : "قم بتحويل تجارب العملاء باستخدام مساعد افتراضي مدعوم بالذكاء الاصطناعي يقدم توصيات في الوقت الفعلي، وتوجيه صوتي، ودعمًا شخصيًا للغاية، مما يعزز التفاعل والمبيعات."
        }
        dict={dict}
        locale={locale}
      />
      <AIPoweredAssistantGateHub
        locale={locale}
        imageSrc="/images/what-aI-powered-assistant.png"
        description={
          locale === "en"
            ? "An AI-driven suite of tools that revolutionizes digital Navigation, Shopping and Customer Service through voice and chat-based interactions. Using (AI) and natural language processing (NLP), it helps users discover products, compare options, and checkout with confidence, all via seamless conversational interfaces."
            : "مجموعة أدوات مدعومة بالذكاء الاصطناعي تُحدث ثورة في التصفح الرقمي والتسوق وخدمة العملاء من خلال التفاعلات الصوتية والدردشة. وباستخدام الذكاء الاصطناعي ومعالجة اللغة الطبيعية، تُساعد هذه المجموعة المستخدمين على اكتشاف المنتجات ومقارنة الخيارات وإتمام عمليات الشراء بثقة، كل ذلك عبر واجهات محادثة سلسة."
        }
      />
      <AIPoweredAssistantSolutionsSection dict={dict} locale={locale} />
      <AIPoweredAssistantFeaturesSection dict={dict} locale={locale} />

      {/* Features Section Image - Full Width */}
      <div className="relative w-full max-w-625 justify-self-center overflow-hidden bg-black">
        <img
          src="/images/gate/AI Powered Assistant/hero2.png"
          alt="Features Section"
          className="h-auto w-full object-cover"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        />
      </div>

      <AiPoweredAssistantBenefitsSection locale={locale} />

      <IndustriesSection
        dict={{
          industries: {
            title:
              dict?.arHome?.industries?.title?.replace("Serve", "") ??
              "Industries We ",
            subtitle:
              locale === "en"
                ? "The Smart Assistant in NovaGates can be applied across a wide range of industries, providing instant answers, personalized recommendations, and interactive support for customers or users, with the ability to expand to any new sector as needed."
                : "يمكن تطبيق المساعد الذكي في NovaGates عبر مجموعة واسعة من الصناعات، حيث يوفر إجابات فورية وتوصيات شخصية ودعمًا تفاعليًا للعملاء أو المستخدمين، مع القدرة على التوسع إلى أي قطاع جديد حسب الحاجة.",
            titleHighlight: "Serve",
            // ctaButton:
            //   dict?.arHome?.industries?.ctaButton ?? "Start my business now",
            items: defaultIndustries,
          },
        }}
        locale={locale}
        industries={defaultIndustries}
        highlightColor="#1DE483"
        // showCTAButton={true}
        bgColor="#000"
      />

      <AICustomIndustryAssistantSection
        locale={locale}
        videoSrc="/images/aI-custom-ndustry.mp4"
      />
      <AIPoweredAssistantSolutionsGridSection dict={dict} locale={locale} />

      <TechLaunchSection
        customBg="#000"
        accentColor="#1DE483"
        dict={defaultTechLaunchDict}
        locale={locale}
      />
      <Footer dict={dict} locale={locale} />
    </section>
  );
}
