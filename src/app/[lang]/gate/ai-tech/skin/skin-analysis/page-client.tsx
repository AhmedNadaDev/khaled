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

  // Derived benefits based on the "Why it matters" text
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "إرشاد الخبراء" : "Expert Guidance",
      desc: isRTL
        ? "مساعدة العملاء على اختيار العناية المناسبة دون حيرة."
        : "Helping customers choose the right skincare without confusion.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "روتين مخصص" : "Personalized Routine",
      desc: isRTL
        ? "توصيات تعتمد على بيانات الجلد الفعلية لاحتياجات محددة."
        : "Recommendations based on actual skin data for specific needs.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "زيادة الثقة" : "Increases Trust",
      desc: isRTL
        ? "التحليل العلمي يبني الثقة في فعالية المنتج."
        : "Scientific analysis builds confidence in product efficacy.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تحسين الرضا" : "Improves Satisfaction",
      desc: isRTL
        ? "العملاء يشترون المنتجات التي تعمل بالفعل لبشرتهم."
        : "Customers buy products that actually work for their skin.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "يعزز التحويل" : "Boosts Conversion",
      desc: isRTL
        ? "تمكين العملاء بالبيانات يقلل من التردد في الشراء."
        : "Empowering customers with data reduces purchase hesitation.",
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
            ? "امنح عملائك رؤى دقيقة عن البشرة في ثوانٍ"
            : "Give Your Customers Expert Skin Insights In Seconds"
        }
        description={
          isRTL
            ? "قدم تحليلًا احترافيًا للبشرة باستخدام الكاميرا فقط. لا تخمين، فقط عناية ذكية بالبشرة مبنية على البيانات."
            : "Deliver professional-level skin analysis using just a camera. no guesswork, just smart, data-driven skincare."
        } //
        imageUrl="/images/gate/ai-tech/skin-analysis/1.png"
        gateName={isRTL ? "تحليل البشرة بالذكاء الاصطناعي" : "AI Skin Analysis"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على تحليل البشرة بالذكاء الاصطناعي"
            : "Overview Of AI Skin Analysis"
        }
        what={
          isRTL
            ? "تحليل البشرة بالذكاء الاصطناعي هو مساعد افتراضي للعناية بالبشرة يقيم مشاكل البشرة الرئيسية باستخدام الذكاء الاصطناعي المتقدم ورؤية الكمبيوتر. من خلال مدخلات الكاميرا الحية، يكتشف حالات الجلد مثل المسام، والاحمرار، والبقع الداكنة، ومستويات الترطيب، والمزيد، مقدمًا تقريرًا مفصلًا وشخصيًا في ثوانٍ. \n الحالات المحللة: البقع، الملمس، الاحمرار، الزيوت، التجاعيد، حب الشباب، ترهل الجفن، أكياس العين."
            : "AI Skin Analysis is a virtual skincare assistant that evaluates key skin concerns using advanced AI and computer vision. With live camera input, it detects skin conditions like pores, redness, dark spots, hydration levels, and more, providing a detailed and personalized report in seconds. \n Simulated Conditions: Spots, Texture, Redness, Oiliness, Moisture Level, Pores, Wrinkles, Acne, Firmness, Eye Bags."
        } //
        why={
          isRTL
            ? "يعاني العملاء في اختيار مستحضرات العناية بالبشرة المناسبة دون توجيه الخبراء. تمكنهم هذه الأداة من الحصول على توصيات مخصصة بناءً على تحليل فعلي للبشرة، مما يزيد من الثقة في المنتج، والرضا، ومعدل التحويل."
            : "Customers struggle to choose the right skincare without expert guidance. This tool empowers them with personalized recommendations based on actual skin analysis, increasing product trust, satisfaction, and conversion."
        } //
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL ? "كشف حالة البشرة" : "Skin Condition Detection",
            description: isRTL
              ? "يكتشف بدقة حالات الجلد الرئيسية: المسام، البقع الداكنة، الخطوط الدقيقة، الاحمرار، الزيوت، الملمس، والمزيد."
              : "Accurately detects key skin conditions: pores, dark spots, fine lines, redness, oiliness, texture, and more.",
          },
          {
            title: isRTL
              ? "يعمل عبر جميع ألوان البشرة"
              : "Works Across All Skin Tones",
            description: isRTL
              ? "تقنية شاملة مدربة على مجموعات بيانات متنوعة لتقديم نتائج دقيقة لكل بشرة."
              : "Inclusive technology trained on diverse datasets to deliver accurate results for every complexion.",
          },
          {
            title: isRTL
              ? "محرك توصية المنتجات"
              : "Product Recommendation Engine",
            description: isRTL
              ? "يقترح منتجات العناية بالبشرة من علامتك التجارية التي تتناسب مع احتياجات بشرة العميل."
              : "Suggests skincare products from your brand that match the customer's skin needs.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "رؤى مدعومة بالذكاء الاصطناعي"
              : "AI-Powered Insights",
            description: isRTL
              ? "يقدم تقريرًا مفصلًا وشخصيًا عن البشرة في ثوانٍ بناءً على مدخلات المستخدم."
              : "Delivers detailed and personalized skin report in seconds based on user's input.",
          },
          {
            title: isRTL ? "دعم متعدد الأجهزة" : "Multi-Device Support",
            description: isRTL
              ? "استخدمه عبر الهاتف الذكي، أو الجهاز اللوحي، أو سطح المكتب، لا حاجة لتنزيلات أو تطبيقات."
              : "Use via smartphone, tablet, or desktop, no downloads or apps needed.",
          },
          {
            title: isRTL ? "معالجة بيانات آمنة" : "Secure Data Handling",
            description: isRTL
              ? "يضمن معالجة جميع بيانات بشرة المستخدم بأمان وخصوصية، وفقًا للمعايير العالمية."
              : "Ensures all user skin data is processed safely and privately, compliant with global standards.",
          },
        ]} //
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 40.38%, #001C1C 80%)"
        dict={defaultTechLaunchDict}
      />

      <TechBenefits
        benefitCardBgColor="via-[#1DE4D0]/20"
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 51.38%, #001C1C 100%)"
        isFullWidth={false}
        title={isRTL ? "الفوائد" : "Benefits"}
        locale={routeLocale}
        image="/images/gate/ai-tech/skin-analysis/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "تحليل البشرة" : "Skin Analysis"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مبني لعلامات العناية بالبشرة، وتجار التجزئة لمستحضرات التجميل، وأطباء الجلدية، ومنصات العافية التي تهدف إلى تزويد العملاء برؤى شخصية عن البشرة وتوصيات بالمنتجات."
            : "Built for skincare brands, beauty retailers, dermatologists, and wellness platforms aiming to provide customers with personalized skin insights and product recommendations."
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
