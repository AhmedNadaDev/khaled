"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import AiGlamAssistantSuiteCarousel from "@/components/templates/ai-glam-assistant-suite-carousel";
import { Footer } from "@/components/templates/footer";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import ar_content_AIGlam from "@/utils/ar-contente-ai-glam-assistant-suite";

interface ClientPageProps {
  dict: any;
  locale: string;
}

export default function ClientPage({ dict, locale }: ClientPageProps) {
  const Galm = ar_content_AIGlam(locale);

  return (
    <div className="text-nova-text-light min-h-screen bg-[#000D08]">
      <NovaGatesNavbar dict={dict} locale={locale} />

      <SuiteHero
        suiteName={
          locale === "ar" ? "  مساعد الجمال الذكي" : "AI Glam Assistant "
        }
        tagText={locale === "ar" ? "جناح" : "Suite"}
        title={
          locale === "ar"
            ? "رفيق ذكي لتجربة أكثر ذكاءً"
            : "Smart Companion for a Smart Beauty Experience"
        }
        description={
          locale === "ar"
            ? " مستشار تجميلي شامل مدعوم بالذكاء الاصطناعي يجمع بين المكياج، العناية بالبشرة، والعطور في تجربة واحدة سلسة. يساعد عملائك في العثور على منتجاتهم المثالية بسهولة، ثقة، ومتعة."
            : "An all-encompassing AI-powered beauty advisor that unifies makeup, skincare, and fragrance guidance into one seamless, intelligent joy."
        }
        image="/images/gate/AI Powered Assistant/ai-glam-assistant-suite/hero.png"
        isSuite={false}
 
      />

      <AiGlamAssistantSuiteCarousel
        slidesProp={Galm.slides}
        dict={dict}
        locale={locale}
        title={
          locale === "ar"
            ? "ذكاء تجميلي شامل"
            : "All-in-One Beauty Intelligence"
        }
        description={
          locale === "ar"
            ? " ذكاء اصطناعي يفهم ملامح الوجه، البشرة، والحواس ليقدّم رحلات شخصية في عالم المكياج، العناية بالبشرة، والعطور عبر مساعد واحد متكامل."
            : "AI that understands faces, skin, and senses — offering personalized makeup, skincare, and fragrance journeys in one seamless assistant."
        }
        bgColor="#000"
      />

      <SuiteLines
        title={Galm.coloredData.title}
        items={Galm.coloredData.features}
      />

      <TechLaunchSection
        accentColor="#1DE483"
        customBg="#000"
        dict={dict}
        locale={locale}
      />

      <Footer dict={dict} locale={locale} />
    </div>
  );
}
