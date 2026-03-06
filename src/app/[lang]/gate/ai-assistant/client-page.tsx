"use client";
import { Footer } from "@/components/templates/footer";
import AiGateHeroSection from "../sections/AiGateHeroSection";
import AIAssistantBenefitsSection from "../sections/AIAssistantBenefitsSection";
import AIAssistantDemoSection from "../sections/AIAssistantDemoSection";
import AIAssistantFeaturesSection from "../sections/AIAssistantFeaturesSection";
import AIAssistantIndustriesSection from "../sections/AIAssistantIndustriesSection";
import AIAssistantIntroSection from "../sections/AIAssistantIntroSection";
import AIAssistantCustomSolutionsSection from "../sections/AIAssistantCustomSolutionsSection";
import AIAssistantSDKSection from "../sections/AIAssistantSDKSection";
import AIPoweredAssistantGateHub from "../sections/AIPoweredAssistantGateHub";
import IndustriesSection from "../sections/IndustriesSection";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface AIAssistantClientPageProps {
  dict: any;
  locale: string;
}

export default function AIAssistantClientPage({
  dict,
  locale,
}: AIAssistantClientPageProps) {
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
    <div className="text-nova-text-light min-h-screen bg-black">
      <AiGateHeroSection
      dict={dict}
      locale={locale}
        imageUrl="/images/gate/ai-assistant/Section (16).png"
        gateName={dict?.aiAssistant?.hero?.gateName ?? "AI Powered Assistant"}
        title={
          dict?.aiAssistant?.hero?.title ??
          "Intelligent AI Assistant for Smart Business Solutions"
        }
        description={
          dict?.aiAssistant?.hero?.description ??
          "AI Assistant Gate is an integrated gate of intelligent technologies that provides smart automation, customer support, and business insights, boosting efficiency and customer satisfaction"
        }
        gateColor="#51F7A1"
      />
      <AIPoweredAssistantGateHub
        locale={locale}
        description={
          locale === "en"
            ? "An AI-driven suite of tools that revolutionizes digital Navigation, Shopping and Customer Service through voice and chat-based interactions. Using (AI) and natural language processing (NLP), it helps users discover products, compare options, and checkout with confidence, all via seamless conversational interfaces."
            : "مجموعة أدوات مدعومة بالذكاء الاصطناعي تُحدث ثورة في التصفح الرقمي والتسوق وخدمة العملاء من خلال التفاعلات الصوتية والدردشة. وباستخدام الذكاء الاصطناعي ومعالجة اللغة الطبيعية، تُساعد هذه المجموعة المستخدمين على اكتشاف المنتجات ومقارنة الخيارات وإتمام عمليات الشراء بثقة، كل ذلك عبر واجهات محادثة سلسة."
        }
      />
      {/* <AIAssistantDemoSection dict={dict} /> */}
      <AIAssistantFeaturesSection dict={dict} locale={locale} />

      {/* Features Section Image - Full Width */}
      <div className="relative w-full bg-black">
        <img
          src="/images/gate/ai-assistant/Features section.png"
          alt="Features Section"
          className="h-auto w-full object-cover"
        />
      </div>

      <AIAssistantBenefitsSection dict={dict} locale={locale} />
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
      <AIAssistantCustomSolutionsSection dict={dict} locale={locale} />
      <TechLaunchSection
        customBg="#000"
        accentColor="#1DE483"
        dict={defaultTechLaunchDict}
        locale={locale}
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
