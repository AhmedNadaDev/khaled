"use client";

import AiGateHeroSection from "../../sections/AiGateHeroSection";
import AiTechHubStatistic from "@/components/templates/ai-tech-hub-statistic";
import DynamicHero from "../../sections/DynamicHero";
import FaceHubSuites from "@/components/templates/face-hub-suites"; // Contextually used for Luxe Look Hub
import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface LuxeLookHubClientProps {
  dict: any;
  routeLocale: string;
  isRTL: boolean;
}

export default function LuxeLookHubClient({
  dict,
  routeLocale,
  isRTL,
}: LuxeLookHubClientProps) {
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
        imageUrl="/images/gate/ai-tech/luxe/hero.png"
        gateName="Luxe Look"
        gateType="Hub"
        title={
          isRTL
            ? "بوابتك الذكية لاكتشاف إطلالات جمالية متكاملة بالذكاء الاصطناعي"
            : "Your Intelligent Gateway To Discovering Complete Beauty Looks With AI"
        }
        description={
          isRTL
            ? "مركز ذكي وشامل يساعد المستخدمين على استكشاف وتخصيص وتجربة إطلالات الجمال الكاملة من خلال مجموعات منسقة"
            : "A smart, all-in-one hub that helps users explore, personalize, and experience full beauty looks through curated combinations"
        }
        gateColor="#1DE4D0"
        withNavBar={false}
        variantColor1="orange"
        variantColor2="gradient1"
      />

      {/* What is Section */}
      <div className="boxed-section my-8 flex flex-col items-center gap-16 justify-self-center lg:flex-row">
        <div className="flex-1 space-y-6">
          <div className="rounded-xl bg-transparent p-4">
            <div className="space-y-6">
              <h2 className="font-oxanium text-4xl font-semibold tracking-tight text-white">
                {isRTL ? (
                  <>
                    ما هو <span className="text-[#1DE4D0]">Luxe Look Hub</span>{" "}
                    ؟
                  </>
                ) : (
                  "What Is Luxe Look Hub?"
                )}
              </h2>
              <div className="h-px w-full bg-white/20"></div>
              <p className="font-montserrat text-lg leading-relaxed font-medium text-white">
                {isRTL
                  ? "Luxe Look Hub هي أداة ذكية لاكتشاف الإطلالات مدعومة بالذكاء الاصطناعي تتيح للعملاء البحث عن إطلالات الجمال المتكاملة واستكشافها وتجربتها في الوقت الفعلي. من الصيحات المنسقة إلى الأنماط الشخصية، يحول هذا المركز الإلهام إلى رحلات تسوق تفاعلية."
                  : "Luxe Look Hub is an intelligent AI-powered look discovery tool that lets customers search for, explore and try complete beauty looks in real time. From curated trends to personalized styles, it transforms inspiration into interactive shopping journeys."}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-black">
            <img
              src="/images/gate/ai-tech/luxe-look/about.png"
              alt="Luxe Look Hub Demo"
              className="h-full w-full object-cover"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%)",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Hub Suites Carousel */}
      <FaceHubSuites
        data={
          isRTL
            ? {
                title: "اكتشف Luxe Look Hub",
                description: "حول الإلهام إلى تجارب تسوق فورية وتفاعلية.",
                buttons: { explore: "اكتشف" },
                suites: [
                  {
                    id: 1,
                    title: "Style Scanner",
                    description: [
                      "السماح للعملاء بالتحميل أو المسح للعثور على إطلالات كاملة.",
                      "التوصية بمنتجات مطابقة من الكتالوج الخاص بك.",
                      "تمكين التجربة الافتراضية الفورية لعمليات شراء واثقة.",
                    ],
                  },
                  {
                    id: 2,
                    title: "Look Book",
                    description: [
                      "عرض إطلالات أنيقة وعصرية.",
                      "السماح للعملاء بتجربة إطلالات كاملة منسقة افتراضياً.",
                      "تمكين شراء العناصر الفردية أو المجموعات الكاملة.",
                    ],
                  },
                ],
              }
            : {
                title: "Discover Luxe Look Hub",
                description:
                  "Turn inspiration into instant, interactive shopping experiences.",
                buttons: { explore: "Explore" },
                suites: [
                  {
                    id: 1,
                    title: "Style Scanner",
                    description: [
                      "Let customers upload or scan to find complete looks.",
                      "Recommend matching products from your catalog.",
                      "Enable instant virtual try-on for confident purchases.",
                    ],
                  },
                  {
                    id: 2,
                    title: "Look Book",
                    description: [
                      "Showcase stylish, trend-driven looks.",
                      "Let customers try full curated looks virtually.",
                      "Enable purchase of individual items or entire sets.",
                    ],
                  },
                ],
              }
        }
        suiteConfig={{
          1: {
            image: "/images/gate/ai-tech/luxe/1.png",
            path: "/gate/ai-tech/luxe/style-scanner-suite",
          },
          2: {
            image: "/images/gate/ai-tech/luxe/2.png",
            path: "/gate/ai-tech/luxe/look-book-suite",
          },
        }}
      />

      {/* Key Features */}
      <MakeupKeyFeatures
        backgroundBulbColor="#1DE4D0"
        bgColor="#0C111D"
        hubName="Luxe Look"
        title={
          isRTL
            ? "لماذا يناسب Luxe Look علامتك التجارية؟"
            : "Why Luxe Look Works For Your Brand?"
        }
        mainImages={{
          center: "/images/gate/ai-tech/luxe/center.png",
          right: "/images/gate/ai-tech/luxe/right.png",
          left: "/images/gate/ai-tech/luxe/left.png",
        }}
        items={[
          {
            title: isRTL ? "من الصيحة إلى التجربة" : "Trend-to-Try-On",
            description: isRTL
              ? "يحول الإلهام الرائج إلى إطلالات تفاعلية قابلة للتسوق."
              : "Transforms trending inspirations into interactive, shoppable looks.",
          },
          {
            title: isRTL ? "تحميل ومسح سلس" : "Seamless Upload & Scan",
            description: isRTL
              ? "يمكن للعملاء تحميل صورة أو مسح نمط لاكتشاف الإطلالة."
              : "Customers can upload a photo or scan a style to discover a look.",
          },
          {
            title: isRTL ? "اكتشاف الإطلالات" : "Look Discovery",
            description: isRTL
              ? "يتيح للمستخدمين استكشاف وتجربة أنماط منسقة بالكامل."
              : "Lets users explore and try entire curated styles, not just single products.",
          },
          {
            title: isRTL ? "مرتبط بالكتالوج" : "Catalog-Linked",
            description: isRTL
              ? "يتم مطابقة كل إطلالة مع منتجات قابلة للشراء مباشرة من مخزونك."
              : "Every look is matched with shoppable products directly from your brand's inventory.",
          },
        ]}
      />

      {/* Who Is This Built For */}
      <HubBuildForMakeup
        locale={routeLocale}
        accentColor="#1DE4D0"
        imageSrc="/images/gate/ai-tech/luxe/tech.png"
        title={
          isRTL
            ? "لمن تم بناء هذه التقنية؟"
            : "Who Is This Technology Built For"
        }
        subtitle={
          isRTL
            ? "مصمم لتمكين العلامات التجارية من تقديم رحلات تسوق غامرة مدعومة بالذكاء الاصطناعي."
            : "Designed to empower brands to deliver immersive, AI-powered shopping journeys."
        }
        cards={[
          {
            title: "Cosmetic Retailers",
            description:
              "Enable shoppers to virtually recreate makeup looks they admire.",
          },
          {
            title: "Beauty & Accessories Brands",
            description:
              "Allow customers to explore full, trend-driven looks instantly.",
          },
          {
            title: "E-commerce Platforms",
            description:
              "Boost engagement with AI-powered look detection mapped to inventory.",
          },
          {
            title: "Marketing & Creative Teams",
            description:
              "Turn campaigns into interactive, shoppable experiences.",
          },
        ]}
      />

      {/* Statistics Section */}
      <AiTechHubStatistic
        bgColor="#1DE4D0"
        data={{
          title: isRTL ? "إحصائيات رئيسية" : "Key Statistics",
          statistics: [
            {
              percentage: "63%",
              title: isRTL
                ? "المتسوقون أكثر عرضة للشراء"
                : "Shoppers More Likely to Buy",
              description: isRTL
                ? "عندما يمكنهم تجربة إطلالة جمالية كاملة افتراضياً"
                : "When they can try a complete beauty look virtually",
            },
            {
              percentage: "71%",
              title: isRTL ? "الجيل Z والألفية" : "Gen Z & Millennials",
              description: isRTL
                ? "يفضلون العلامات التجارية التي تساعدهم على إعادة إنشاء إطلالة"
                : "Prefer brands that help them recreate a look from photo or trend",
            },
            {
              percentage: "2.4x",
              title: isRTL ? "معدلات تحويل أعلى" : "Higher Conversion Rates",
              description: isRTL
                ? "أبلغ عنها تجار التجزئة الذين يقدمون تجارب 'تسوق الإطلالة'"
                : "reported by beauty retailers offering 'shop the look' experiences",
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
