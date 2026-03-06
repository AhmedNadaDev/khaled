"use client";

import { Box, PencilRuler, ShoppingCart, Store } from "lucide-react";

import AiGateHeroSection from "../sections/AiGateHeroSection";
import { Footer } from "@/components/templates/footer";
import IndustriesSection from "../sections/IndustriesSection";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import VisualizationTechBenefitsSection from "../sections/VisualizationTechBenefitsSection";
import VisualizationTechFeaturesSection from "../sections/VisualizationTechFeaturesSection";
import VisualizationTechIntroSection from "../sections/VisualizationTechIntroSection";

interface VisualizationTechClientPageProps {
  locale: string;
  dict: any;
}

export default function VisualizationTechClientPage({
  dict,
  locale,
}: VisualizationTechClientPageProps) {
  const isEn = locale === "en";

  const defaultIndustries = [
    {
      id: 0,
      title: isEn ? "Product Brands" : "العلامات التجارية للمنتجات",
      icon: "/svgs/box.svg",
      description: isEn
        ? "Showcase your products with advanced interactive visualization that allows customers to explore every angle, zoom in on details, and experience hyper-realistic previews. By letting users interact with items virtually, brands can build stronger trust, highlight product quality, and create a more engaging shopping journey."
        : "اعرض منتجاتك بتقنيات تصور تفاعلية متقدمة تتيح للعملاء استكشاف كل زاوية، وتكبير التفاصيل، وتجربة معاينات واقعية للغاية. من خلال السماح للمستخدمين بالتفاعل مع العناصر افتراضيًا، يمكن للعلامات التجارية بناء ثقة أقوى، وإبراز جودة المنتج، وخلق رحلة تسوق أكثر جذبًا.",
      image: "/images/gate/visualization/Image copy.png",
      glowColor: "#4AA0F7",
    },
    {
      id: 1,
      title: isEn ? "E-Commerce Platforms" : "منصات التجارة الإلكترونية",
      icon: "/svgs/shopping-cart.svg",
      description: isEn
        ? "Enhance your online store by integrating interactive visualization solutions across a wide range of product categories. Give shoppers the ability to see how products will look in full detail before they purchase, reducing hesitation, lowering return rates, and increasing conversions."
        : "عزز متجرك الإلكتروني من خلال دمج حلول التصور التفاعلي عبر مجموعة واسعة من فئات المنتجات. امنح المتسوقين القدرة على رؤية كيف ستبدو المنتجات بكافة تفاصيلها قبل الشراء، مما يقلل من التردد، ويخفض معدلات الإرجاع، ويزيد من عمليات التحويل.",
      image: "/images/gate/visualization/Image copy 2.png",
      glowColor: "#1DE483",
    },
    {
      id: 2,
      title: isEn ? "Product Designers & Engineers" : "مصممو ومهندسو المنتجات",
      icon: "/svgs/design.svg",
      description: isEn
        ? "Transform the design process with realistic visualization tools that allow teams to test, refine, and present concepts like never before. By simulating materials, proportions, and environments, designers and engineers can communicate ideas more effectively, reduce development time, and ensure products meet expectations before they’re built."
        : "حول عملية التصميم باستخدام أدوات تصور واقعية تتيح للفرق اختبار المفاهيم وتكرارها وتقديمها بشكل لم يسبق له مثيل. من خلال محاكاة المواد والأبعاد والبيئات، يمكن للمصممين والمهندسين توصيل الأفكار بشكل أكثر فعالية، وتقليل وقت التطوير، وضمان تلبية المنتجات للتوقعات قبل بنائها.",
      image: "/images/gate/visualization/Image copy 3.png",
      glowColor: "#F7EC6F",
    },
    {
      id: 3,
      title: isEn ? "Smart Retail & Showrooms" : "التجزئة الذكية وصالات العرض",
      icon: "/svgs/home.svg",
      description: isEn
        ? "Upgrade physical shopping experiences with 3D-powered displays on in-store screens or mobile apps. Bridge the gap between digital and physical retail by reducing floor inventory and showcasing more products digitally, freeing up physical space. and creating a personalized shopping journey that increases engagement and sales."
        : "ارتقِ بتجارب التسوق الواقعية من خلال شاشات عرض مدعومة بالتقنية ثلاثية الأبعاد داخل المتاجر أو عبر تطبيقات الجوال. سد الفجوة بين التجزئة الرقمية والواقعية من خلال تقليل المخزون المعروض واستعراض المزيد من المنتجات رقميًا، مما يوفر مساحة في المتجر ويخلق رحلة تسوق مخصصة تزيد من التفاعل والمبيعات.",
      image: "/images/gate/visualization/Image.png",
      glowColor: "#A44C58",
    },
  ];

  return (
    <div className="bg-[#0D0009] text-nova-text-light min-h-screen">
      <AiGateHeroSection
        imageUrl="/images/gate/visualization/Section (15).png"
        gateName={dict.gates.visualization.hero.gateName}
        title={
          isEn
            ? "Experience Products Like Never Before"
            : "جرب المنتجات كما لم تفعل من قبل"
        }
        description={
          isEn
            ? "Visualization Tech Gate is an integrated gate of immersive technologies that showcases products with augmented reality and interactive rendering, boosting awareness, engagement, and purchase confidence."
            : "بوابة تكنولوجيا التصور هي بوابة متكاملة من التقنيات الغامرة التي تعرض المنتجات باستخدام الواقع المعزز والرندرة التفاعلية، مما يعزز الوعي والمشاركة وثقة الشراء."
        }
        dict={dict}
        locale={locale}
        gateColor="#FF00C0"
        variantColor1="orange"
        variantColor2="gradient1"
      />
      <div className="relative">
        <div className="absolute top-1/3 right-0 z-[9999] h-[837px] w-[93px] -translate-y-1/3 rounded-full bg-[#FF00C0] opacity-75 blur-[258.33px]" />
        <VisualizationTechIntroSection dict={dict} locale={locale} />
        <VisualizationTechFeaturesSection dict={dict} locale={locale} />
      </div>
      <div className="relative w-full bg-[#0D0009]">
        <img
          src="/images/gate/visualization/Features section (4).png"
          alt="Features Section"
          className="h-auto w-full object-cover"
        />
      </div>

      <VisualizationTechBenefitsSection dict={dict} locale={locale} />
      <IndustriesSection
        titlePosition="top"
        locale={locale}
        industries={defaultIndustries}
        highlightColor="#fb5de9"
        bgColor="#0D0009"
      />
      <TechLaunchSection
        customBg="#0D0009"
        accentColor="#FF3EE7"
        dict={dict}
        locale={locale}
        title={
          isEn
            ? "Are You Ready To Launch Visualization Tech Gate?"
            : "هل أنت مستعد لإطلاق بوابة تكنولوجيا التصور؟"
        }
        subtitle={
          isEn
            ? "SDKs and plugins for smooth integration in websites & mobile applications whether you’re running an online store or a mobile app, we’ve got you covered."
            : "أدوات تطوير البرمجيات (SDKs) وإضافات لدمج سلس في المواقع الإلكترونية وتطبيقات الجوال، سواء كنت تدير متجرًا إلكترونيًا أو تطبيقًا، فنحن نوفر لك كل ما تحتاجه."
        }
        withStars={false}
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
