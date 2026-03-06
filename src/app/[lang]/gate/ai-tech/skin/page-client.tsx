"use client";

import AiGateHeroSection from "../../sections/AiGateHeroSection";
import AiTechHubStatistic from "@/components/templates/ai-tech-hub-statistic";
import DynamicHero from "../../sections/DynamicHero";
import FaceHubSuites from "@/components/templates/face-hub-suites"; // مُستخدم كقالب لعرض الأجنحة
import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface SkinHubClientProps {
  dict: any;
  routeLocale: string;
  isRTL: boolean;
}

export default function SkinHubClient({
  dict,
  routeLocale,
  isRTL,
}: SkinHubClientProps) {
  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#000d0d] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={routeLocale as any} />
      </div>

      {/* Hero Section */}
      <DynamicHero
        imageUrl="/images/gate/ai-tech/skin/hero.png"
        gateName="Skin"
        gateType="Hub"
        title={
          isRTL
            ? "البوابة الذكية لتجارب العناية بالبشرة المدعومة بالذكاء الاصطناعي"
            : "The Smart Gateway To AI-Powered Skincare Experiences"
        }
        description={
          isRTL
            ? "حل متكامل لتخصيص العناية بالبشرة يجمع بين تقنيات الذكاء الاصطناعي والواقع المعزز للتحليل والمطابقة والمحاكاة"
            : "All-in-one solution for skin personalization. It brings together a powerful suite of AI and AR-driven technologies designed to analyze, match, and simulate"
        }
        gateColor="#1DE4D0"
        withNavBar={false}
        variantColor1="orange"
        variantColor2="gradient1"
      />

      {/* What is Section */}
      <div className="boxed-section my-8 flex flex-col-reverse justify-between gap-16 lg:flex-row">
        <div className="flex-1 space-y-6">
          <div className="rounded-xl bg-transparent p-4">
            <div className="max-w-[550px] space-y-6">
              <h2 className="font-oxanium text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                {isRTL ? (
                  <>
                    ما هو <span className="text-[#1DE4D0]">Skin Hub</span> ؟
                  </>
                ) : (
                  "What Is Skin Hub?"
                )}
              </h2>
              <div className="h-px w-full bg-white/20"></div>
              <p className="font-montserrat text-xs sm:text-lg leading-relaxed sm:font-medium text-[#E6E6E6B2] sm:text-[#FAFAFAB2]">
                {isRTL
                  ? "Skin Hub هو حل متكامل للعناية بالبشرة مدعوم بالذكاء الاصطناعي والواقع المعزز يتيح للمستخدمين تحليل بشرتهم فوراً، وإيجاد مطابقات مخصصة للمنتجات، وتصور نتائج حقيقية قبل وبعد الاستخدام. يعمل عبر جميع درجات البشرة وظروف الإضاءة."
                  : "Skin Hub is an all-in-one AI and AR-powered skincare solution that lets users instantly analyze their skin, find personalized product matches, and visualize real-time before-and-after results. Working across all skin tones and lighting conditions, delivering an interactive, confidence-driven experience that boosts engagement, conversions, and customer satisfaction"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <img
            src="/images/gate/ai-tech/skin/about.png"
            alt="Skin Hub Demo"
            className="max-h-[268px] w-full max-w-[640px] object-cover"
            style={{
              WebkitMaskImage:
                "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%)",
              maskImage:
                "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* Hub Suites Carousel */}
      <FaceHubSuites
        data={
          isRTL
            ? {
                title: "اكتشف باقة Skin Hub المتكاملة",
                description:
                  "افتح رؤى مخصصة للعناية بالبشرة فوراً باستخدام الذكاء الاصطناعي.",
                buttons: { explore: "اكتشف" },
                suites: [
                  {
                    id: 1,
                    title: "رؤى البشرة (Skin Insights)",
                    description: [
                      "يعمل عبر جميع درجات البشرة وأنواع الوجه وظروف الإضاءة.",
                      "محرك توصيات مدمج لاقتراحات منتجات مخصصة.",
                      "لا حاجة لتحميل تطبيقات، جاهز للمتصفح والمنصات المختلفة.",
                    ],
                  },
                ],
              }
            : {
                title: "Discover the Complete Skin Hub",
                description:
                  "Unlock personalized AI skincare insights instantly.",
                buttons: { explore: "Explore" },
                suites: [
                  {
                    id: 1,
                    title: "Skin Insights",
                    description: [
                      "Works across skin tones, face types, and lighting conditions",
                      "Built-in recommendation engine for tailored product suggestions",
                      "No app downloads needed, browser and platform-ready",
                    ],
                  },
                ],
              }
        }
        suiteConfig={{
          1: {
            image: "/images/gate/ai-tech/skin/1.png",
            path: "/gate/ai-tech/skin/skin-insights-suite",
          },
        }}
      />

      {/* Key Features */}
      <MakeupKeyFeatures
        backgroundBulbColor="#1DE4D0"
        bgColor="#0C111D"
        title={
          isRTL
            ? "لماذا تختار Skin Hub لعلامتك التجارية؟"
            : "Why Product Skin Hub For Your Brand?"
        }
        mainImages={{
          center: "/images/gate/ai-tech/skin/feat-center.png",
          right: "/images/gate/ai-tech/skin/feat-right.png",
          left: "/images/gate/ai-tech/skin/feat-left.png",
        }}
        items={[
          {
            icon: "/svgs/skin-analysis.svg",
            title: isRTL
              ? "تحليل البشرة بالذكاء الاصطناعي"
              : "AI-Powered Skin Analysis",
            description: isRTL
              ? "يقدم رؤى دقيقة حول مشاكل البشرة، مما يساعد العلامات التجارية على وضع المنتجات بدقة."
              : "Delivers accurate insights on skin concerns, helping brands position products with precision.",
          },
          {
            icon: "/svgs/chart.svg",
            title: isRTL ? "تصور في الوقت الحقيقي" : "Real-Time Visualization",
            description: isRTL
              ? "يعرض محاكاة لنتائج المنتجات قبل وبعد، مما يعزز ثقة الشراء."
              : "Shows before-and-after simulations of product results, driving stronger purchase confidence.",
          },
          {
            icon: "/svgs/matching.svg",
            title: isRTL ? "مطابقة مخصصة" : "Personalized Matching",
            description: isRTL
              ? "يوصي بنظام العناية بالبشرة الصحيح المصمم لنوع بشرة وحالة كل مستخدم فريدة."
              : "Recommends the right skincare regimen tailored to each user's unique skin type and condition.",
          },
          {
            icon: "/svgs/catalog.svg",
            title: isRTL ? "مرتبط بالكتالوج" : "Catalog-Linked",
            description: isRTL
              ? "كل توصية مرتبطة مباشرة بكتالوجك، مما يجعل الإلهام قابلاً للشراء فوراً."
              : "Every recommendation is tied directly to your catalog, making inspiration instantly shoppable.",
          },
        ]}
      />

      {/* Built For Section */}
      <HubBuildForMakeup
        locale={routeLocale}
        flipImg
        accentColor="#1DE4D0"
        bgColor="#000d0d"
        imageSrc="/images/gate/ai-tech/skin/tech.png"
        title={
          isRTL
            ? "صُمم لقادة التجميل الرقمي"
            : "Built For Digital Beauty Leaders"
        }
        subtitle={
          isRTL
            ? "تمكين العلامات التجارية من تقديم توصيات مخصصة للبشرة مدعومة بالذكاء الاصطناعي."
            : "Empowering brands to provide AI-powered personalized skin recommendations."
        }
        cards={[
          {
            title: "Cosmetic Retailers",
            description:
              "Help shoppers find the perfect shades for their skin tone and more to increase customer engagement and boost online sales.",
          },
          {
            title: "Skincare Brands",
            description:
              "Enhance customers’ shopping experience with real-time skin products simulations, helping them make confident purchase decisions.",
          },
          {
            title: "E-commerce Platforms",
            description:
              "Boost confidence with AI-powered personalized product recommendations and before-and-after simulations online",
          },
          {
            title: "Clinics & Aesthetic Centers",
            description:
              "Deliver instant, camera-based skin assessments that provide accurate insights for seamless consultations.",
          },
        ]}
      />

      {/* Statistics Section */}
      <AiTechHubStatistic
        bgImgUrl="/images/statistics-bg.png"
        bgColor="#1DE4D0"
        data={{
          title: isRTL ? "الإحصائيات الرئيسية" : "Key Statistics",
          statistics: [
            {
              percentage: "85%",
              title: isRTL ? "دقة التشخيص" : "Diagnostic Accuracy",
              description: isRTL
                ? "في اكتشاف حالات البشرة الشائعة من خلال التحليل المدعوم بالذكاء الاصطناعي"
                : "In detecting common skin conditions with AI-driven analysis",
            },
            {
              percentage: "25%",
              title: isRTL
                ? "زيادة في الاحتفاظ بالعملاء"
                : "Boost in Customer Retention",
              description: isRTL
                ? "مدفوعة بتوصيات العناية بالبشرة المخصصة بالذكاء الاصطناعي"
                : "Driven by AI-personalized skincare recommendations.",
            },
            {
              percentage: "40%",
              title: isRTL
                ? "زيادة في معدلات التحويل"
                : "Increase in Conversion Rates",
              description: isRTL
                ? "في تجارة التجميل الإلكترونية من خلال الأدوات المدعومة بالذكاء الاصطناعي"
                : "In cosmetics e-commerce through AI-powered tools.",
            },
          ],
        }}
      />

      <TechLaunchSection
        accentColor="#1DE4D0"
        dict={defaultTechLaunchDict}
        locale={routeLocale as any}
        customBg="#000d0d"
      />

      <Footer dict={defaultTechLaunchDict} locale={routeLocale as any} />
    </div>
  );
}
