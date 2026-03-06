"use client";

// import AnimatedLines from "@/components/AnimatedLines";
import { Footer } from "@/components/templates/footer";
import type { Locale } from "@/i18n-config";
import Overview3DViewTech from "@/components/templates/overview-3d-view";
import ProductVertualizationHero from "../../../sections/ProductVertualizationHero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";
import NovaGatesNavbar from "@/components/nav/navbar";
import { getDictionary } from "@/dictionaries/dictionaries";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function Page(props: PageProps) {
  const { lang } = await props.params;

  const locale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(locale);

  return (
    <section className="text-nova-text-light min-h-screen bg-[#0D0009]">
      <ProductVertualizationHero
        imageUrl={"/images/gate/visualization/3d-view-tech/hero.png"}
        gateName={locale === "en" ? "3DView" : " العرض ثلاثي الأبعاد"}
        vto={locale === "en" ? "Technology" : "تقنية"}
        title={
          locale === "en"
            ? "See the Product, Just Like It’s in Your Hands"
            : "شاهد المنتج كما لو كان في يديك"
        }
        description={
          locale === "en"
            ? "3D View allows users to rotate, zoom in, and inspect every product in full detail,just like they would in a physical store."
            : "تتيح تقنية العرض ثلاثي الأبعاد للمستخدمين تدوير المنتج، والتكبير، وفحص كل جزء من تفاصيل المنتج، تمامًا كما يفعلون في المتجر الفعلي."
        }
        dict={dict}
        locale={locale}
      />
      <Overview3DViewTech
        locale={locale}
        title={
          locale === "en"
            ? "Overview Of The 3D View"
            : "نظرة عامة على العرض ثلاثي الأبعاد"
        }
        what={
          locale === "en"
            ? "A fully interactive 3D display that transforms static product pages into immersive experiences. Shoppers can rotate products freely, zoom in and out to examine materials and textures, switch between color variants, and explore animations, just as they would in a physical store."
            : "عرض ثلاثي الأبعاد تفاعلي بالكامل يحول صفحات المنتجات التقليدية إلى تجربة غامرة. يمكن للعملاء تدوير المنتج بحرية، والتكبير والتصغير لفحص الخامات والتفاصيل، والتبديل بين الألوان المختلفة، واستكشاف الحركات تمامًا كما في المتجر الفعلي."
        }
        why={
          locale === "en"
            ? "3D View builds customer confidence, increases engagement, and significantly improves conversion rates by allowing shoppers to experience the product before purchasing."
            : "يساعد العرض ثلاثي الأبعاد على بناء ثقة العميل، وزيادة التفاعل، وتحسين معدلات التحويل بشكل ملحوظ من خلال تمكين المستخدم من تجربة المنتج قبل الشراء."
        }
        video="/images/gate/visualization/product-visualization-suite/360.mp4"
      />
      {/* <TechHero
        techName="3D View Tech"
        title="Immersive, high-converting online 3D product viewing"
        description="Give your customers the power to view products in 3D with precision and ease, no physical samples required"
      /> */}
      {/* <TechOverview
        techName="3D View Tech"
        whatIsText="AI-powered 3D visualization technology that creates realistic product models for immersive viewing experiences"
        whyMattersText="Provide customers with detailed 3D product views that enhance understanding and boost purchase confidence"
        imageUrl="https://api.builder.io/api/v1/image/assets/TEMP/3d-view-tech-demo?width=600&height=400"
        dict={defaultTechLaunchDict}
        locale="en"
      /> */}
      <TechFeatures
        locale={locale}
        image="/images/gate/visualization/3d-view-tech/fire.png"
        leftColumnFeatures={[
          {
            title: "High-Resolution Zoom",
            description:
              "Let users zoom in on fine details like textures, finishes, and materials.",
          },
          {
            title: "Hyper-Realistic Rendering",
            description:
              "Capture light, shadows, and material qualities with lifelike precision.",
          },
          {
            title: "True-to-Scale Accuracy",
            description:
              "Products are displayed in exact proportions, helping customers understand size and fit in real spaces.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: "Seamless Cross-Device Compatibility",
            description:
              "No downloads needed, works smoothly across all browsers and devices.",
          },
          {
            title: "Supports Multiple Product Types",
            description:
              "Ideal for products like home decor, furniture and more.",
          },
          {
            title: "Interactive Zoom & Rotate",
            description:
              "Users can inspect items from every angle, down to fine details, finishes, and textures.",
          },
        ]}
        customTitleBackground="linear-gradient(90deg, rgba(69, 0, 48, 1) 0%, rgba(176, 0, 127, 0.50) 40.38%, rgba(69, 0, 48, 1) 80%)"
        dict={defaultTechLaunchDict}
      />
      {/* <AnimatedLines secondaryColor="#0E1221" primaryColor="#E41D87" /> */}
      <TechBenefits
        benefitCardBgColor="via-pink-500/20"
        customTitleBackground="linear-gradient(90deg, rgba(22, 31, 54, 0.40) 0%, rgba(176, 0, 127, 0.50) 51.38%, rgba(22, 31, 54, 0.40) 100%)"
        isFullWidth={false}
        title="Benefits"
        locale={locale}
        image="/images/gate/visualization/3d-view-tech/vase.png"
      />
      <TechCTA
        techName="3D View Technology"
        dict={defaultTechLaunchDict}
        locale={locale}
        bgColor="#FF3EE7"
      />
      <TechLaunchSection
        customBg="0C111D"
        accentColor="#FF3EE7"
        title="Are You Ready To Launch Visualization Tech Gate?"
        subtitle="SDKs and Plugins for Smooth Integration in Websites & Mobile Applications. Whether you're running an online store or a mobile app, we've got you covered."
        dict={defaultTechLaunchDict}
        locale={locale}
        withStars={false}
      />
      <Footer dict={defaultTechLaunchDict} locale={locale} />
      {/* <Footer dict={dict} locale={locale} /> */}
    </section>
  );
}
