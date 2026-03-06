"use client";

import DynamicHero from "../../../sections/DynamicHero";
import { Footer } from "@/components/templates/footer";
import type { Locale } from "@/i18n-config";
import { MessageCircleHeart } from "lucide-react";
import NovaGatesNavbar from "@/components/nav/navbar";
import Overview3DViewTech from "@/components/templates/overview-3d-view";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface ClientProps {
  routeLocale: Locale;
  dict: any;
}

export default function PageClient({ routeLocale, dict }: ClientProps) {
  const isRTL = routeLocale === "ar";

  // Benefits derived from the value proposition of simulating results
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "معاينة النتائج" : "Visualize Results",
      desc: isRTL
        ? "دع العملاء يرون فعالية المنتج قبل الشراء."
        : "Let customers see product efficacy before they buy.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "بناء الثقة" : "Build Trust",
      desc: isRTL
        ? "قلل من الشك من خلال إظهار تحولات واقعية للبشرة."
        : "Reduce skepticism by showing realistic skin transformations.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تثقيف العملاء" : "Educate Customers",
      desc: isRTL
        ? "أظهر بوضوح ما تفعله منتجاتك (مثل الترطيب، الإشراق)."
        : "Clearly demonstrate what your products do (e.g., hydrate, brighten).",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "مقارنة فورية" : "Instant Comparison",
      desc: isRTL
        ? "تتيح ميزة قبل/بعد اتخاذ قرارات واثقة."
        : "Before/After feature enables confident decision making.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "زيادة التحويل" : "Increase Conversion",
      desc: isRTL
        ? "المتسوقون الواثقون أقل عرضة للتردد في الشراء."
        : "Confident shoppers are less likely to hesitate at checkout.",
    },
  ];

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

      <DynamicHero
        title={
          isRTL
            ? "دع العملاء يرون نتائج العناية بالبشرة قبل الشراء"
            : "Let Customers See Skincare Results Before They Buy"
        }
        description={
          isRTL
            ? "محاكاة البشرة بالذكاء الاصطناعي تحول اكتشاف العناية بالبشرة من خلال معاينات مرئية حية لنتائج المنتج."
            : "AI Skin Simulation transforms skincare discovery with live, visual previews of product results."
        } //
        imageUrl="/images/gate/ai-tech/skin-simulation/1.png"
        gateName={
          isRTL ? "محاكاة البشرة بالذكاء الاصطناعي" : "AI Skin Simulation"
        }
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على محاكاة البشرة بالذكاء الاصطناعي"
            : "Overview Of AI Skin Simulation"
        }
        what={
          isRTL
            ? "أداة مدعومة بالذكاء الاصطناعي والواقع المعزز تحاكي النتائج المرئية لمنتجات العناية بالبشرة مباشرة على وجه المستخدم في الوقت الفعلي. تستخدم رسم خرائط الوجه والعرض الديناميكي لإظهار تأثيرات المنتج بشكل فوري وتفاعلي. تشمل الحالات المحاكاة: حب الشباب، الهالات السوداء، البقع، الملمس، والتجاعيد."
            : "An AI and AR-powered tool that simulates the visible results of skincare and complexion products directly on the user's face in real-time. It uses facial mapping and dynamic rendering to show product effects instantly and interactively. Simulated Conditions: Acne, Dark Circles, Spots, Texture, Wrinkles."
        } //
        why={
          isRTL
            ? "غالبًا ما يكون تسوق مستحضرات العناية بالبشرة تخمينًا. يواجه العملاء صعوبة في تخيل كيف سيحسن المنتج مشاكل بشرتهم المحددة. تزيل محاكاة البشرة هذا الشك من خلال توفير معاينة واقعية للمستقبل، مما يبني الثقة ويسرع قرار الشراء."
            : "Skincare shopping is often a guessing game. Customers struggle to visualize how a product will improve their specific skin concerns. AI Skin Simulation removes this uncertainty by providing a realistic 'future face' preview, building confidence and accelerating the path to purchase."
        }
         video="/videos/skin ananlysis tech_2_1.mp4"
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة حية لنتائج المنتج"
              : "Live Product Result Simulation",
            description: isRTL
              ? "يظهر تأثيرات واقعية للترطيب، والإشراق، والنعومة فوراً على بشرة المستخدم."
              : "Shows realistic effects of hydration, radiance, and smoothness instantly on user’s skin.",
          },
          {
            title: isRTL
              ? "يعمل على جميع ألوان البشرة"
              : "Works on All Skin Tones",
            description: isRTL
              ? "مدرب على بيانات بشرة شاملة لتقديم معاينات واقعية لكل بشرة."
              : "Trained on inclusive skin data to deliver realistic previews for every complexion.",
          },
          {
            title: isRTL
              ? "يدعم أنواع منتجات متعددة"
              : "Supports Multiple Product Types",
            description: isRTL
              ? "يحاكي نتائج المرطبات، والبرايمر، وكريمات BB، وكريم الأساس، والسيروم، والمزيد."
              : "Simulates results for moisturizers, primers, BB creams, foundations, serums, and more.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "رسم خرائط البشرة بالذكاء الاصطناعي"
              : "AI-Powered Skin Mapping",
            description: isRTL
              ? "يفهم لون البشرة، والملمس، والخطوط لتطبيق تأثيرات المنتج بدقة."
              : "Understands skin tone, texture, and contours to apply product effects accurately.",
          },
          {
            title: isRTL
              ? "متوافق مع منصات متعددة"
              : "Multi-Platform Compatible",
            description: isRTL
              ? "استخدمه على الهواتف الذكية، والأجهزة اللوحية، وسطح المكتب. لا حاجة لتنزيل تطبيق."
              : "Use on smartphones, tablets, desktops. No app download required.",
          },
          {
            title: isRTL ? "عرض قبل وبعد" : "Before & After View",
            description: isRTL
              ? "مفتاح مدمج لمقارنة البشرة الطبيعية مقابل تأثير المنتج المحاكى جنبًا إلى جنب."
              : "Built-in toggle to compare natural skin vs. simulated product effect side by side.",
          },
        ]} //
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 40.38%, #001C1C 80%)"
        dict={defaultTechLaunchDict}
      />

      <TechBenefits
        benefitCardBgColor="#04524A"
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 51.38%, #001C1C 100%)"
        isFullWidth={false}
        title={isRTL ? "الفوائد" : "Benefits"}
        locale={routeLocale}
        showphoto={true}
        toptext="/images/signal lines.png"
        image="/images/gate/ai-tech/skin-simulation/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "محاكاة البشرة" : "AI Skin Simulation"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مبني لعلامات العناية بالبشرة، وشركات مستحضرات التجميل، وأطباء الجلدية، وتجار التجزئة الذين يهدفون إلى السماح للعملاء بمعاينة تحولات البشرة، واختبار العلاجات افتراضيًا، واتخاذ خيارات منتجات واثقة."
            : "Built for skincare brands, cosmetic companies, dermatologists, and beauty retailers aiming to let customers preview skin transformations, test treatments virtually, and make confident product choices."
        } //
        dict={defaultTechLaunchDict}
        locale={routeLocale}
        bgColor="#1DE4D0"
      />

      <TechLaunchSection
        withStars={false}
        accentColor="#1DE4D0"
        customBg="#000d0d"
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
      />

      <Footer dict={defaultTechLaunchDict} locale={routeLocale} />
    </div>
  );
}
