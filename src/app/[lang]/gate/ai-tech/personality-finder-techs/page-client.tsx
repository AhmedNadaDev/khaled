"use client";

import AISuiteCarousel from "@/components/templates/ai-suite-carousel";
import AiGateHeroSection from "../../sections/AiGateHeroSection";
import { Footer } from "@/components/templates/footer";
import type { Locale } from "@/i18n-config";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteLines from "@/components/templates/sute-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface ClientProps {
  routeLocale: Locale;
  dict: any;
}

export default function PageClient({ routeLocale, dict }: ClientProps) {
  const isRTL = routeLocale === "ar";

  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#000d0d] ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={routeLocale} />
      </div>

      <AiGateHeroSection
        imageUrl="/images/demo/checker.png" // Use appropriate hero image
        gateName={isRTL ? "مكتشف الشخصية" : "Personality Finder"}
        gateType={isRTL ? "مجموعة" : "Suite"}
        title={
          isRTL
            ? "جمال يطابق الروح، ليس فقط المظهر"
            : "Beauty That Matches The Soul, Not Just The Surface"
        }
        description={
          isRTL
            ? "تجربة اكتشاف منتجات ذكية تمزج بين الذكاء الاصطناعي والواقع المعزز والتحليل العاطفي لمساعدة المستخدمين في العثور على المكياج والإكسسوارات والعطور والإطلالات التي تتماشى مع شخصيتهم الداخلية."
            : "An intelligent product discovery experience that blends AI, AR, and emotional profiling to help users find makeup, accessories, perfumes and looks that align with their inner persona."
        }
        gateColor="#1DE4D0" // Matches the teal theme from screenshots
        withNavBar={false}
        withButtons={false}
      />

      <AISuiteCarousel
        locale={routeLocale}
        title={isRTL ? "الجمال يلتقي بالشخصية" : "Beauty Meets Personality"}
        description={
          isRTL
            ? "ذكاء اصطناعي يقرأ الوجوه، والمزاج، والأساليب للتوصية بالمكياج والإكسسوارات المثالية لكل شخصية."
            : "AI that reads faces, moods, and styles to recommend the perfect makeup and accessories for every persona."
        }
        slidesProp={[
          {
            key: "persona-glow",
            title: isRTL ? "تألق الشخصية بالذكاء الاصطناعي" : "AI Persona Glow",
            subtitle: isRTL
              ? "مكياج يعكس الهالة الداخلية"
              : "Makeup That Reflects Inner Vibe",
            description: isRTL
              ? "يحلل الإشارات الوجهية لاكتشاف شخصية المستخدم ويوصي بأنماط مكياج مطابقة وفقًا لذلك."
              : "Analyzes facial cues to detect a user's persona and recommends matching makeup styles accordingly.",
            video: "/videos/personality-finder/1.mp4",
            link: "/gate/ai-tech/persona/persona-glow",
            keyFeatures: isRTL
              ? [
                  "توصيات مكياج تراعي المشاعر",
                  "قابلة للتكيف مع أنواع منتجات مكياج متعددة",
                  "نتائج في الوقت الفعلي دون الحاجة للتنزيل",
                ]
              : [
                  "Emotion-aware makeup recommendations",
                  "Adaptable to multiple makeup product types",
                  "Real-time results with no download required",
                ],
            howItWorks: isRTL
              ? [
                  "يكشف بنية الوجه وإشارات المشاعر الدقيقة",
                  "يعين مطابقة للشخصية",
                  "يوصي بالظلال والقوام التي تتماشى مع هالة أسلوب المستخدم",
                ]
              : [
                  "Detects facial structure and subtle emotion signals",
                  "Assigns a personality match",
                  "Recommends shades and textures that align with the user's style aura",
                ],
          },
          {
            key: "persona-style",
            title: isRTL ? "نمط الشخصية بالذكاء الاصطناعي" : "AI Persona Style",
            subtitle: isRTL
              ? "أكسسوارات تضخم الشخصية"
              : "Accessories That Amplify Personality",
            description: isRTL
              ? "يقرأ ملامح الوجه لتحديد نوع نمط المستخدم ثم يوصي بالإكسسوارات التي تبرز شخصياتهم."
              : "Reads facial features to determine the user's style type then recommends accessories that amplify their personalities.",
            video: "/videos/personality-finder/2.mp4",
            link: "/gate/ai-tech/persona/persona-style",
            keyFeatures: isRTL
              ? [
                  "توجيه مخصص لكل شخصية مستخدم",
                  "إقران ذكي للإكسسوارات بناءً على التناغم البصري",
                  "يعمل عبر أنماط مختلفة من الإكسسوارات",
                  "تجربة متكاملة وربط بالمنتجات",
                ]
              : [
                  "Tailored guidance per user personality",
                  "Smart accessory pairing based on visual harmony",
                  "Works across different styles of accessories",
                  "Integrated try-on and product linking",
                ],
            howItWorks: isRTL
              ? [
                  "يحلل شكل الوجه، والعاطفة، والتوازن البصري",
                  "يطابق مع شخصيات الأناقة المحددة",
                  "يقترح أنماط إكسسوارات للتجربة الافتراضية الفورية",
                ]
              : [
                  "Analyzes face shape, emotion, and visual balance",
                  "Matches with defined style personas",
                  "Suggests accessory styles for immediate virtual try-on",
                ],
          },
          {
            key: "persona-essence",
            title: isRTL
              ? "جوهر الشخصية بالذكاء الاصطناعي"
              : "AI Persona Essence",
            subtitle: isRTL
              ? "عطور تطابق الشخصية"
              : "Fragrances That Match Personality",
            description: isRTL
              ? "يقرأ الإشارات الوجهية للكشف عن شخصية العطر للمستخدم، ويوصي بالعطور التي تطابق شخصيتهم."
              : "Reads facial cues to reveal a user's fragrance persona, recommending perfumes that match their personality.",
            video: "/videos/personality-finder/3.mp4",
            link: "/gate/ai-tech/persona/persona-essence",
            keyFeatures: isRTL
              ? [
                  "توصيات عطور مدفوعة بالعاطفة",
                  "اكتشاف عطور مخصص",
                  "يعمل عبر جميع مجموعات العطور",
                  "اقتراحات في الوقت الفعلي، لا حاجة لتطبيق",
                ]
              : [
                  "Emotion-driven perfume recommendations",
                  "Personalized scent discovery",
                  "Works across all fragrance collections",
                  "Real-time suggestions, no app required",
                ],
            howItWorks: isRTL
              ? [
                  "يحلل ملامح الوجه والتعابير الدقيقة",
                  "يرسم خرائط المستخدمين لنماذج العطور",
                  "يقترح روائح تعكس جوهرهم الداخلي",
                ]
              : [
                  "Analyzes facial features and micro-expressions",
                  "Maps users to fragrance archetypes",
                  "Suggests scents that reflect their inner essence",
                ],
          },
          {
            key: "persona-look",
            title: isRTL ? "مظهر الشخصية بالذكاء الاصطناعي" : "AI Persona Look",
            subtitle: isRTL
              ? "تنسيق يعكس الشخصية"
              : "Styling That Mirrors Personality",
            description: isRTL
              ? "توصي هذه الأداة بإطلالات المكياج والإكسسوارات التي تتماشى مع سمات شخصية المستخدم التي تم فك شفرتها من الإشارات الوجهية."
              : "Styling That Mirrors Personality. This tool recommends makeup and accessory looks that align with the user's personality traits decoded from facial cues.",
            video: "/videos/personality-finder/4.mp4",
            link: "/gate/ai-tech/persona/persona-look",
            keyFeatures: isRTL
              ? [
                  "اقتراحات تنسيق مدفوعة بالشخصية",
                  "تنسيق مظهر كامل (مكياج، إكسسوارات)",
                  "ربط مباشر بالمنتجات من كتالوجك",
                  "قابل للتكيف عبر وجوه وأنماط متنوعة",
                ]
              : [
                  "Personality-driven styling suggestions",
                  "Complete look curation (makeup, accessories)",
                  "Direct product linking from your catalog",
                  "Adaptive across diverse faces & styles",
                ],
            howItWorks: isRTL
              ? [
                  "يقرأ الذكاء الاصطناعي تناغم الوجه، والتعابير، والإشارات الدقيقة للكشف عن الشخصية",
                  "يطابق سمات الشخصية مع ملفات تعريف التنسيق المنسقة",
                  "يقترح إطلالات كاملة تناسب شخصية المستخدم",
                  "يربط التوصيات مباشرة بوحدات تخزين الكتالوج (SKUs)",
                  "يعمل مع الكاميرا الحية أو الصور المحملة",
                ]
              : [
                  "AI reads facial harmony, expressions, and subtle cues to reveal personality",
                  "Matches personality traits to curated styling profiles",
                  "Suggests full looks that fits the user's personality",
                  "Connects recommendations directly to your catalog SKUs",
                  "Works with live camera or uploaded selfies/videos",
                ],
          },
        ]}
      />

      <SuiteLines
        locale={routeLocale}
        title={
          isRTL
            ? "مكتشف الشخصية يُمكّن العلامات التجارية الحديثة"
            : "Personality Finder Empowers Modern Brands"
        }
        image="/images/gate/ai-tech/face-analyser/hero2.png"
        features={[
          {
            id: 1,
            title: isRTL ? "رابط عاطفي" : "Emotional Bond",
            description: isRTL
              ? "تعزيز مشاركة أعمق وطويلة الأمد مع العملاء."
              : "Foster deeper engagement and long-term with customers.",
            color: "#A44C58",
            position: "left",
          },
          {
            id: 2,
            title: isRTL ? "اكتشف وعبّر" : "Discover And Express",
            description: isRTL
              ? "شجع المستخدمين على استكشاف أسلوبهم الفريد."
              : "Encourage users to explore their unique style.",
            color: "#05C76C",
            position: "right",
          },
          {
            id: 3,
            title: isRTL ? "تسوق ذكي" : "Smart Shopping",
            description: isRTL
              ? "وجه العملاء من خلال تجربة مخصصة."
              : "Guide customers through a personalized experience.",
            color: "#FFF200",
            position: "left",
          },
          {
            id: 4,
            title: isRTL ? "تميز" : "Stand Out",
            description: isRTL
              ? "ميز علامتك التجارية بتقديم توصيات تركز على الشخصية."
              : "Differentiate your brand by offering persona-focused recommendation.",
            color: "#EC9F06",
            position: "right",
          },
          {
            id: 5,
            title: isRTL ? "دمج سهل" : "Easy Integration",
            description: isRTL
              ? "ادمج المجموعة عبر المواقع الإلكترونية، والتطبيقات، والمنصات داخل المتجر."
              : "Integrate the suite across websites, apps, and in-store platforms.",
            color: "#62B5D1",
            position: "left",
          },
        ]}
      />

      <TechLaunchSection
        withStars={false}
        accentColor="#1DE4D0"
        title={
          isRTL
            ? "هل أنت مستعد لإطلاق بوابة تقنية الذكاء الاصطناعي؟"
            : "Are You Ready To Launch AI Tech Gate?"
        }
        subtitle={
          isRTL
            ? "مجموعات أدوات تطوير البرمجيات (SDKs) والإضافات لدمج سلس في المواقع الإلكترونية وتطبيقات الهاتف، سواء كنت تدير متجرًا عبر الإنترنت أو تطبيقًا للهاتف المحمول، فنحن نغطي احتياجاتك."
            : "SDKs and plugins for smooth integration in websites & mobile applications whether you’re running an online store or a mobile app, we’ve got you covered."
        }
        dict={defaultTechLaunchDict}
        locale={routeLocale}
        customBg="#000d0d"
      />

      <Footer dict={defaultTechLaunchDict} locale={routeLocale} />
    </div>
  );
}
