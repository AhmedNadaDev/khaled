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

  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "اكتشاف مخصص" : "Personalized Discovery",
      desc: isRTL
        ? "حول تسوق العطور إلى تجربة شخصية وموجهة."
        : "Turn fragrance shopping into an intimate, guided experience.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تعزيز التفاعل" : "Boosts Engagement",
      desc: isRTL
        ? "يشجع المتسوقين على استكشاف خطوط عطرية لم يكونوا ليفكروا فيها من قبل."
        : "Encourages shoppers to explore fragrance lines they wouldn’t have otherwise considered.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تقليل التردد في الشراء" : "Reduces Purchase Uncertainty",
      desc: isRTL
        ? "يمنح العملاء الثقة عند شراء العطور عبر الإنترنت دون تجربتها مسبقاً."
        : "Gives customers confidence in blind perfume buying online.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL
        ? "يبرز علامتك التجارية كمبتكرة"
        : "Positions Your Brand as Innovative",
      desc: isRTL
        ? "تميز عن غيرك بتقديم تجربة حسية مدعومة بالذكاء الاصطناعي."
        : "Stand out by offering an AI-powered sensory bridge.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "زيادة المبيعات والولاء" : "Drives Sales & Loyalty",
      desc: isRTL
        ? "يميل العملاء للشراء أكثر عندما يشعرون أن العطر يطابق هويتهم."
        : "Customers are more likely to buy when they feel a fragrance matches their identity.",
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
          isRTL ? "عطور تناسب ملامح الوجه" : "Scents That Match Shopper’s Face"
        }
        description={
          isRTL
            ? "محرك توصيات ذكي يحلل ملامح الوجه وتناغمها لاقتراح عطور تتناسب مع المستخدم."
            : "An intelligent recommendation engine that analyzes facial features and harmony to suggest perfumes that resonate with the user"
        }
        imageUrl="/images/gate/ai-tech/hero1.png"
        gateName={isRTL ? "عطر الوجه بالذكاء الاصطناعي" : "AI Face Aroma"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      {/* UPDATED: Passing 'what' and 'why' instead of description */}
      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على تقنية عطر الوجه بالذكاء الاصطناعي"
            : "Overview Of The AI Face Aroma"
        }
        what={
          isRTL
            ? "تقنية عطر الوجه بالذكاء الاصطناعي (العطور) هي أداة متقدمة تربط بين تحليل الوجه وتفضيلات العطور. من خلال مسح وجه المستخدم عبر الكاميرا الحية، تقوم بفك رموز الإشارات الدقيقة مثل التناسق، والملامح، والتعبيرات لتوصية بالعطور التي تتماشى مع هوية المستخدم."
            : "AI Face Aroma (Perfumes) is a cutting-edge AI tool that links facial analysis with fragrance preferences. By scanning the user’s face via live camera, it decodes subtle cues such as symmetry, contours, and expressions to recommend perfumes that align with the user."
        }
        why={
          isRTL
            ? "العطر هو أكثر من مجرد رائحة، إنه هوية. غالبًا ما يواجه المتسوقون صعوبة في اختيار العطور عبر الإنترنت، حيث لا يمكن اختبار الرائحة رقميًا. تسد تقنية عطر الوجه بالذكاء الاصطناعي هذه الفجوة الحسية من خلال ربط الهوية البصرية بالتعبير الشمي، مما يوفر الثقة في اختيار العطور التي تشعر بأنها فريدة لهم."
            : "Perfume is more than just scent, it’s identity. Shoppers often struggle to choose fragrances online, as smell cannot be tested digitally. AI Face Aroma bridges this sensory gap by connecting visual identity with olfactory expression, offering confidence in choosing perfumes that feel uniquely theirs."
        }
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم خرائط الوجه بالذكاء الاصطناعي"
              : "AI-Driven Facial Mapping",
            description: isRTL
              ? "يحلل تناغم الوجه، التماثل، وتعبيرات الوجه للربط مع العائلات العطرية."
              : "Analyzes facial harmony, symmetry, and expression cues to connect with fragrance families.",
          },
          {
            title: isRTL ? "سلس عبر المنصات" : "Seamless Cross-Platform",
            description: isRTL
              ? "يعمل عبر المتصفح، بدون تطبيقات، ويعمل على الهواتف، سطح المكتب، والأجهزة اللوحية."
              : "Browser-based, app-free, works on mobile, desktop, and tablets.",
          },
          {
            title: isRTL
              ? "قاعدة بيانات عالمية شاملة"
              : "Inclusive Global Database",
            description: isRTL
              ? "مدرب على عائلات عطرية متنوعة وتفضيلات ثقافية من جميع أنحاء العالم."
              : "Trained on diverse fragrance families and cultural preferences worldwide.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "مطابقة العطور الشخصية"
              : "Personalized Perfume Matching",
            description: isRTL
              ? "يوصي بعطور مصممة خصيصًا لكل مستخدم."
              : "Recommends perfumes that are tailored precisely for each user.",
          },
          {
            title: isRTL
              ? "متصل بكتالوج العطور الخاص بك"
              : "Connected to Your Perfume Catalog",
            description: isRTL
              ? "يربط التوصيات مباشرة بوحدات التخزين (SKUs) المتاحة في متجرك."
              : "Links matches directly to SKUs available in your store.",
          },
          {
            title: isRTL ? "رؤى مبنية على السلوك" : "Behavior-Driven Insights",
            description: isRTL
              ? "يتتبع تفاعلات المستخدم لتحسين التوصيات وزيادة التفاعل."
              : "Tracks user interactions to refine recommendations and boost engagement.",
          },
        ]}
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 40.38%, #001C1C 80%)"
        dict={defaultTechLaunchDict}
      />

      <TechBenefits
        benefitCardBgColor="via-[#1DE4D0]/20"
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 51.38%, #001C1C 100%)"
        isFullWidth={false}
        title={isRTL ? "الفوائد" : "Benefits"}
        locale={routeLocale}
        image="/images/gate/ai-tech/item1.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "عطر الوجه" : "Face Aroma"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who is this technology built for?"
        }
        description={
          isRTL
            ? "دور العطور، تجار التجزئة لمنتجات التجميل، ومنصات التجارة الإلكترونية التي تسعى لإحداث ثورة في اكتشاف العطور بتخصيص مدعوم بالذكاء الاصطناعي."
            : "Perfume houses, beauty retailers, and e-commerce platforms seeking to revolutionize fragrance discovery with AI-driven personalization."
        }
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
