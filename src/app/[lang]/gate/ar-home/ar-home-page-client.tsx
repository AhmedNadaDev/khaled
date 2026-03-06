"use client";

import ARHomeBenefitsSection from "../sections/ARHomeBenefitsSection";
import ARHomeFeaturesSectionNew from "../sections/ARHomeFeaturesSectionNew";
import ARHomeIntroSection from "../sections/ARHomeIntroSection";
import ARSpaceSolutionsSection from "../sections/ARSpaceSolutionsSection";
import { Footer } from "@/components/templates/footer";
import HeroGateSection from "../sections/HeroGateSection";
import IndustriesSection from "../sections/IndustriesSection";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ARHomePageClientProps {
  dict: any;
  locale: string;
}

export default function ARHomePageClient({
  dict,
  locale,
}: ARHomePageClientProps) {
  const isRTL = locale === "ar";

  // Define AR Home specific industries data
  const arHomeIndustries = [
    {
      id: 0,
      title: "Furniture & Décor Brands",
      icon: "/svgs/couch.svg",
      description:
        "Allow your customers to virtually test a wide range of furniture and décor products, including sofas, tables, lighting, and more, in real time, giving them a fully immersive and interactive experience that helps them visualize their complete home look before making a purchase",
      image: "/images/gate/ar-home/Image (13).png",
    },
    {
      id: 1,
      title: "Home Improvement Services",
      icon: "/svgs/shopping-cart.svg",
      description:
        "Allow your customers to virtually try on home improvement solutions, including renovations, fixtures, and decor elements in real time. Give them the confidence to find their perfect match, visualize how items complement their space, and explore combinations",
      image: "/images/gate/ar-home/Image (14).png",
    },
    {
      id: 2,
      title: "E-Commerce Platforms",
      icon: "/svgs/hammer.svg",
      description:
        "Integrate virtual try-on across a wide range of home product categories, letting shoppers see exactly how furniture and décor will look or fit in their space before adding them to their cart. Enhance online shopping with an interactive, realistic experience.",
      image: "/images/gate/ar-home/Image (15).png",
    },
    {
      id: 3,
      title: "Interior Designers & Architects",
      icon: "/svgs/crown.svg",
      description:
        "Bring virtual try-on experiences to interior design consultations, interactive showrooms, or mobile apps. Create a seamless bridge between physical and digital design, allowing customers to explore, mix, and match items in real time for a fully engaging design experience",
      image: "/images/gate/ar-home/Image (16).png",
    },
    {
      id: 4,
      title: "Smart Retail & Showrooms",
      icon: "/svgs/shopping-bag.svg",
      description:
        "Transform physical retail spaces with AR technology that lets customers visualize products in their homes before purchase. Create interactive showroom experiences that bridge online and offline shopping.",
      image: "/images/gate/ar-home/Image (17).png",
    },
  ];

  return (
    <div className={`text-nova-text-light min-h-screen bg-black`}>
      <HeroGateSection
        imageUrl="/images/Hero header section.png"
        gateName={dict?.arHome?.gateName || "AR Home"}
        title={
          dict?.arHome?.title || "Transform Home Shopping with AR Experiences"
        }
        description={
          dict?.arHome?.description ||
          "AR Space Gate, lets customers visualize furniture & decor in their space instantly, boosting confidence, cutting returns, and increasing sales"
        }
        dict={dict}
        locale={locale}
      />
      <ARHomeIntroSection dict={dict} locale={locale} />
      <ARSpaceSolutionsSection dict={dict} locale={locale} />
      <ARHomeFeaturesSectionNew
        dict={dict.visualizationTechFeature}
        description={
          isRTL
            ? "أدوات مصممة لجعل تجربة تسوق الديكور المنزلي والأثاث سلسة وفعالة."
            : "Tools designed to make Home Decor and Furniture shopping seamless and effective."
        }
        features={[
          {
            title: isRTL ? "وضع بمقاييس حقيقية" : "True-to-Scale Placement",
            description: isRTL
              ? "معاينة واقعية للمنتجات داخل مساحة العميل."
              : "Realistic product previews inside the customer’s space.",
          },
          {
            title: isRTL ? "تصور كامل للمساحة" : "Full-Space Visualization",
            description: isRTL
              ? "معاينة الغرف بالأثاث والإضاءة للحصول على رؤية تصميمية متكاملة."
              : "Preview rooms with furniture and lighting for a complete design view.",
          },
          {
            title: isRTL ? "واجهة قابلة للتخصيص" : "Customizable Interface",
            description: isRTL
              ? "خيارات العلامة التجارية البيضاء المصممة لتناسب هوية علامتك."
              : "White-label options tailored to your brand experience.",
          },
          {
            title: isRTL ? "متوافق مع الخصوصية" : "Privacy Compliant",
            description: isRTL
              ? "مبني ليتوافق مع معايير GDPR و CCPA لضمان ثقة العملاء."
              : "Built to meet GDPR & CCPA standards for customer trust.",
          },
          {
            title: isRTL ? "دعم متعدد اللغات" : "Multi-Language Support",
            description: isRTL
              ? "يدعم الجماهير العالمية بواجهات متعددة اللغات."
              : "Supports global audiences with multilingual interfaces.",
          },
          {
            title: isRTL ? "تحليلات فورية" : "Real-Time Analytics",
            description: isRTL
              ? "تتبع الاستخدام والتفضيلات والأداء بشكل فوري."
              : "Track usage, preferences, and performance instantly.",
          },
        ]}
      />

      {/* Features Section Image */}
      <div className="relative w-full bg-black">
        <img
          src="/images/Features section (3).png"
          alt="Features Section"
          className="h-auto w-full object-cover"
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

      <ARHomeBenefitsSection dict={dict.arHome} />

      {/* Dynamic Industries */}
      <IndustriesSection
        dict={{
          industries: {
            title:
              dict?.arHome?.industries?.title?.replace("Serve", "") ??
              "Industries We ",
            subtitle: "Tailored for modern home & interior businesses",
            titleHighlight: "Serve",
            items: dict?.arHome?.industries?.items,
          },
        }}
        bgColor="#0d0306"
        cardBgColor="#000000"
        desktopCardBgColor="#000000"
        locale={locale}
        industries={arHomeIndustries}
        highlightColor="#C2406B"
      />
      <TechLaunchSection
        title={
          isRTL
            ? "هل أنت مستعد لإطلاق بوابة الفضاء AR؟"
            : "Are You Ready To Launch AR Space Gate?"
        }
        dict={dict}
        locale={locale}
        accentColor="#C2406B"
        customBg="#0d0306"
      />
      <Footer dict={dict} />
    </div>
  );
}
