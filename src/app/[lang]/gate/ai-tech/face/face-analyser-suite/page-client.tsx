"use client";

import AISuiteCarousel from "@/components/templates/ai-suite-carousel";
import AiGateHeroSection from "../../../sections/AiGateHeroSection";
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
      <div className="absolute inset-0 z-[1100] h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={routeLocale} />
      </div>

      <AiGateHeroSection
        imageUrl="/images/demo/checker.png"
        gateName={isRTL ? "محلل الوجه" : "Face Analyser"}
        gateType={isRTL ? "مجموعة" : "Suite"}
        title={
          isRTL
            ? "البوابة الذكية لتجارب جمال مخصصة"
            : "The Smart Gateway to Personalized Beauty Experiences"
        }
        description={
          isRTL
            ? "مجموعة مركزية من تقنيات الذكاء الاصطناعي المصممة لتحليل وفهم والاستجابة للملامح الفريدة لكل مستخدم وأسلوبه الشخصي."
            : "A central suite of AI-powered technologies designed to analyze, understand, and respond to each user’s unique facial features and personal style"
        }
        gateColor="#1DE4D0"
        withNavBar={false}
        withButtons={false}
        filterColor="#0D1E1E80"
      />

      <AISuiteCarousel
        locale={routeLocale}
        title={
          isRTL ? "وجوه أذكى، خيارات أذكى" : "Smarter Faces, Smarter Choices"
        }
        description={
          isRTL
            ? "ذكاء اصطناعي يقرأ ملامح الوجه للتوصية بالمكياج والعطور والإكسسوارات المثالية."
            : "AI that reads facial features to recommend the perfect makeup, perfumes, and accessories"
        }
        slidesProp={[
          {
            key: "face-match",
            title: isRTL ? "مطابقة الوجه بالذكاء الاصطناعي" : "AI Face Match",
            subtitle: isRTL
              ? "مستشار المكياج الشخصي لعميلك"
              : "Your Customer’s Personal Makeup Advisor",
            description: isRTL
              ? "يحلل محرك الذكاء الاصطناعي هذا بنية الوجه ويوصي بمنتجات المكياج وفقًا لذلك."
              : "This AI-powered engine analyzes facial structure and recommends makeup products accordingly",
            video: "/videos/face-analyser/1.mp4",
            link: "/gate/ai-tech/face/face-match",
            keyFeatures: isRTL
              ? [
                  "كشف شكل الوجه",
                  "توصيات مخصصة بناءً على بنية الوجه",
                  "مطابقة ملامح الوجه مع وحدات تخزين المنتجات (SKUs) المناسبة من الكتالوج",
                ]
              : [
                  "Face shape detection",
                  "Personalized recommendations based on facial structure",
                  "Matches facial features with suitable product SKUs from your catalog",
                ],
            howItWorks: isRTL
              ? [
                  "يحلل الذكاء الاصطناعي معالم الوجه ولون البشرة في الوقت الفعلي",
                  "يحدد ظلال المكياج واللمسات النهائية الأكثر جاذبية",
                  "يقترح فورًا منتجات تعزز الملامح الطبيعية",
                  "يسمح للمستخدمين بتجربة التوصيات افتراضيًا على الفور",
                ]
              : [
                  "AI analyzes facial landmarks and skin tone in real-time",
                  "Determines the most flattering makeup shades and finishes",
                  "Instantly suggests products that enhance natural features",
                  "Allows users to virtually try on recommendations immediately",
                ],
          },
          {
            key: "face-look",
            title: isRTL ? "إطلالة الوجه بالذكاء الاصطناعي" : "AI Face Look",
            subtitle: isRTL
              ? "إطلالات كاملة – منسقة بإتقان."
              : "Complete Looks – Perfectly Curated.",
            description: isRTL
              ? "إطلالات كاملة تعتمد على ملامح وجه المستخدم، مما يضمن التناغم بين المظهر وشكل الوجه."
              : "Complete looks based on the user's facial features, ensuring harmony between look and face shape",
            video: "/videos/face-analyser/2.mp4",
            link: "/gate/ai-tech/face/face-look",
            keyFeatures: isRTL
              ? [
                  "كشف شكل الوجه والملامح",
                  "توصيات إطلالة مخصصة",
                  "كتالوج رقمي منسق مع وحدات تخزين المنتجات المطابقة",
                  "اقتراحات عبر فئات متعددة (مكياج، إكسسوارات)",
                ]
              : [
                  "Face shape & feature detection",
                  "Personalized look recommendations",
                  "Curated digital lookbook with matching product SKUs",
                  "Cross-category suggestions (Make-up, accessories)",
                ],
            howItWorks: isRTL
              ? [
                  "يتم عرض كل مظهر كمجموعة مكياج كاملة منسقة",
                  "كل منتج (أحمر شفاه، ظلال عيون، كريم أساس، إلخ) مرتبط بالكتالوج الخاص بك",
                  "يمكن للمستخدمين النقر والتجربة الافتراضية وإضافة العناصر إلى عربة التسوق فورًا",
                  "اختر منتجات فردية أو اشترِ مظهر المكياج بالكامل بنقرة واحدة",
                ]
              : [
                  "Each look is displayed as a full-face styled makeup set",
                  "Every product (lipstick, eyeshadow, foundation, etc.) is linked to your catalog",
                  "Users can click, virtually try on, and add items to cart instantly",
                  "Choose individual products or buy the entire makeup look in one tap",
                ],
          },
          {
            key: "face-stylist",
            title: isRTL ? "مصفف الوجه بالذكاء الاصطناعي" : "AI Face Stylist",
            subtitle: isRTL
              ? "أناقة تناسب الوجه – تمامًا"
              : "Style That Fits the Face – Perfectly",
            description: isRTL
              ? "تم تصميم هذه الأداة لاقتراح إكسسوارات تتطابق مع هندسة وجه المستخدم لتحقيق تناغم بصري مثالي."
              : "This tool is built to Suggest accessories that match the user’s facial geometry for perfect visual harmony",
            video: "/videos/face-analyser/3.mp4",
            link: "/gate/ai-tech/face/face-stylist",
            keyFeatures: isRTL
              ? [
                  "كشف شكل الوجه",
                  "توصيات مخصصة بناءً على بنية الوجه",
                  "مطابقة ملامح الوجه مع وحدات تخزين المنتجات المناسبة من الكتالوج",
                ]
              : [
                  "Face shape detection",
                  "Personalized recommendations based on facial structure",
                  "Matches facial features with suitable product SKUs from your catalog",
                ],
            howItWorks: isRTL
              ? [
                  "يقوم الذكاء الاصطناعي بمسح شكل وجه العميل ونسبه",
                  "يكشف المناطق الرئيسية مثل العيون والأذنين ومحاذاة الجبهة",
                  "يطابق الإكسسوارات لتناسب تلك الملامح بشكل أفضل",
                  "يوفر وحدات تخزين منتجات مخصصة مباشرة من الكتالوج الخاص بك",
                  "يعمل مع الكاميرا الحية أو صور السيلفي/الفيديوهات المحملة",
                ]
              : [
                  "AI scans the customer’s face shape and proportions",
                  "Detects key areas such as eyes, ears, and forehead alignment",
                  "Matches accessories to best suit those features",
                  "Provides tailored product SKUs directly from your catalog",
                  "Works with live camera or uploaded selfies/videos",
                ],
          },
          {
            key: "face-aroma",
            title: isRTL ? "عطر الوجه بالذكاء الاصطناعي" : "AI Face Aroma",
            subtitle: isRTL
              ? "مستشار العطور الشخصي للعميل"
              : "Customer’s Personal Fragrance Advisor",
            description: isRTL
              ? "يقرأ محرك الذكاء الاصطناعي هذا ملامح الوجه للتوصية بالعطور التي تتناسب مع طابع كل متسوق."
              : "This AI engine reads facial features to recommend perfumes that match each shopper’s vibe",
            video: "/videos/face-analyser/4.mp4",
            link: "/gate/ai-tech/face/face-aroma",
            keyFeatures: isRTL
              ? [
                  "مطابقة الرائحة بناءً على الشخصية",
                  "توصيات عطور مخصصة",
                  "مطابقة إشارات الوجه مع وحدات التخزين المناسبة",
                ]
              : [
                  "Personality-driven scent matching",
                  "Personalized perfume recommendations",
                  "Matches facial cues with suitable SKUs",
                ],
            howItWorks: isRTL
              ? [
                  "يحلل تعبيرات الوجه والإشارات الدقيقة لتحديد المزاج",
                  "يرسم خرائط لتناغم الوجه مع عائلات عطور محددة",
                  "يقترح عطورًا تتماشى مع الشخصية التي يظهرها المستخدم",
                  "يربط الاقتراحات مباشرة بوحدات تخزين الزجاجات القابلة للشراء",
                ]
              : [
                  "Analyzes facial expressions and micro-cues to determine mood",
                  "Maps facial harmony to specific fragrance families",
                  "Suggests perfumes that align with the user's projected persona",
                  "Connects suggestions directly to purchasable bottle SKUs",
                ],
          },
        ]}
      />

      <SuiteLines
        locale={routeLocale}
        title={
          isRTL
            ? "تقنيات محلل الوجه تمكّن علامات الجمال الحديثة"
            : "Face Analyser Techs Empowers Modern Beauty Brands"
        }
        image="/images/gate/ai-tech/face-analyser/hero2.png"
        features={[
          {
            id: 1,
            title: isRTL ? "زيادة معدلات التحويل" : "Higher Conversions",
            description: isRTL
              ? "منتجات مطابقة لملامح كل متسوق."
              : "Products matched to each shopper’s features.",
            color: "#A44C58",
            position: "left",
          },
          {
            id: 2,
            title: isRTL ? "مخصص" : "Personalized",
            description: isRTL
              ? "توصيات مخصصة وشخصية."
              : "Tailored, one-on-one recommendations.",
            color: "#05C76C",
            position: "right",
          },
          {
            id: 3,
            title: isRTL ? "قرارات أذكى" : "Smarter Decisions",
            description: isRTL
              ? "خيارات أسرع بدقة الذكاء الاصطناعي."
              : "Faster choices with AI accuracy.",
            color: "#FFF200",
            position: "left",
          },
          {
            id: 4,
            title: isRTL ? "تعزيز الاكتشاف" : "Boost Discovery",
            description: isRTL
              ? "اكتشاف منتجات قد يغفل عنها العملاء."
              : "Uncover products customers might overlook.",
            color: "#EC9F06",
            position: "right",
          },
          {
            id: 5,
            title: isRTL ? "تجربة الجيل القادم" : "Next-Gen Experience",
            description: isRTL
              ? "تسوق فاخر مدعوم بالابتكار."
              : "Premium shopping powered by innovation.",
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
