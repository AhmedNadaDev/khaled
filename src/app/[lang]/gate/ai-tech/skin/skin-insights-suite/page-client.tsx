"use client";

import AISuiteCarousel from "@/components/templates/ai-suite-carousel";
import DynamicHero from "../../../sections/DynamicHero";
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

      <DynamicHero
        title={
          isRTL
            ? "كل ما يحتاجه عملاؤك لفهم بشرتهم"
            : "Everything Your Customers Need To Understand About Their Skin"
        }
        description={
          isRTL
            ? "تجمع هذه المجموعة مجموعة كاملة من أدوات ذكاء البشرة الافتراضية المدعومة بالذكاء الاصطناعي ورؤية الكمبيوتر. من تحليل حالة الجلد المتعمق إلى مطابقة اللون الشخصية والمحاكاة الواقعية."
            : "This Suite combines a complete set of virtual skin intelligence tools powered by AI and computer vision. From in-depth skin condition analysis to personalized tone matching and realistic simulation."
        } //
        imageUrl="/images/gate/ai-tech/skin-insight/img.png" // Update with correct hero image
        gateName={isRTL ? "مجموعة رؤى البشرة" : "Skin Insight"}
        gateType={isRTL ? "مجموعة" : "Suite"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <AISuiteCarousel
        locale={routeLocale}
        title={
          isRTL
            ? "تشخيص فوري للبشرة بمستوى الخبراء"
            : "Instant, Expert-Level Skin Diagnosis"
        }
        description={
          isRTL
            ? "دع العملاء يمسحون بشرتهم لاكتشاف الحالات وتلقي توصيات منتجات مخصصة فورًا."
            : "Let customers scan their skin to detect conditions and instantly receive personalized product recommendations."
        } //
        slidesProp={[
          {
            key: "skin-analysis",
            title: isRTL
              ? "تحليل البشرة بالذكاء الاصطناعي"
              : "AI Skin Analysis",
            subtitle: isRTL
              ? "تشخيص فوري للبشرة بمستوى الخبراء"
              : "Instant, Expert-Level Skin Diagnosis",
            description: isRTL
              ? "يمسح العملاء بشرتهم لاكتشاف الحالات وتلقي تقرير مخصص مع توصيات المنتجات فورًا."
              : "customers scan their skin to detect conditions and instantly receive a personalized report with product",
            video: "/videos/skin-insight/1.mp4", // Update path
            link: "/gate/ai-tech/skin/skin-analysis",
            keyFeatures: isRTL
              ? [
                  "تشخيص البشرة في الوقت الفعلي بدقة عالية",
                  "يغطي 14 مشكلة جلدية في مسح واحد",
                  "مطابقة منتجات مخصصة لتحويلات أفضل",
                  "لا يتطلب تطبيقًا، معتمد بالكامل على المتصفح",
                ]
              : [
                  "Real-time skin diagnostics with high accuracy",
                  "Covers 14 skin concerns in one scan",
                  "Personalized product matching for better conversions",
                  "No app required, fully browser-based",
                ],
            howItWorks: isRTL
              ? [
                  "مساعد افتراضي للعناية بالبشرة يقيم مخاوف البشرة الرئيسية باستخدام الذكاء الاصطناعي ورؤية الكمبيوتر.",
                  "من خلال مدخلات الكاميرا الحية، يكتشف حالات الجلد مثل المسام، والاحمرار، والبقع الداكنة، ومستويات الترطيب، والمزيد، مقدمًا تقريرًا مفصلًا وشخصيًا في ثوانٍ.",
                  "الحالات المحاكاة: البقع، الملمس، الاحمرار، الزيوت، مستوى الرطوبة، المسام، ترهل الجفن السفلي، ترهل الجفن العلوي، الإشراق، التجاعيد، حب الشباب، الصلابة، أكياس العين",
                ] // Adapted from generic description as specific card text wasn't fully visible but generic description exists in context history.
              : [
                  "AI scans the user's face to identify skin conditions",
                  "Analyzes key metrics like wrinkles, spots, and texture",
                  "Generates a personalized skin report",
                  "Recommends specific products to address identified concerns",
                ],
          },
          {
            key: "skin-tone-finder",
            title: isRTL
              ? "مكتشف لون البشرة بالذكاء الاصطناعي"
              : "AI Skin Tone Finder",
            subtitle: isRTL
              ? "اعثر على التطابق المثالي في كل مرة"
              : "Find the Perfect Match Every Time",
            description: isRTL
              ? "ساعد المستخدمين على اكتشاف درجة كريم الأساس المثالية لديهم من خلال اكتشاف دقيق للون مدعوم بالذكاء الاصطناعي."
              : "Help users discover their ideal foundation shade with precise AI-powered tone detection",
            video: "/videos/skin-insight/2.mp4", // Update path
            link: "/gate/ai-tech/skin/skin-tone-finder",
            keyFeatures: isRTL
              ? [
                  "كشف دقيق للغاية للون واللون الفرعي",
                  "مطابقة ظلال شاملة لجميع ألوان البشرة",
                  "توصيات مخصصة فورية",
                  "معتمد على المتصفح، لا يتطلب تطبيقًا",
                ]
              : [
                  "Hyper-accurate tone and undertone detection",
                  "Inclusive shade matching for all skin tones",
                  "Instant personalized recommendations",
                  "Browser-based, no app required",
                ],
            howItWorks: isRTL
              ? [
                  "يمسح ويحدد لون البشرة بدقة باستخدام الذكاء الاصطناعي.",
                  "يوصي بأفضل المنتجات المطابقة بناءً على تحليل اللون.",
                  "يتصل بمخزونك لعرض المطابقات المتاحة فقط، مما يعزز التحويلات.",
                ] // Adapted based on previous context for similar tech.
              : [
                  "Scans user's skin to detect exact tone and undertone",
                  "Compares skin data against your product shade range",
                  "Recommends the best matching foundation or concealer",
                  "Allows instant virtual try-on of the suggested shade",
                ],
          },
          {
            key: "skin-simulation",
            title: isRTL
              ? "محاكاة البشرة بالذكاء الاصطناعي"
              : "AI Skin Simulation",
            subtitle: isRTL
              ? "عاين مستقبل بشرتهم"
              : "Preview the Future of Their Skin",
            description: isRTL
              ? "يمكن للعملاء تصور كيف قد تحسن المنتجات بشرتهم بمرور الوقت، مما يعزز الثقة وقرارات الشراء."
              : "Customers can visualize how products may improve their skin over time, boosting confidence and purchase decisions",
            video: "/videos/skin-insight/3.mp4", // Update path
            link: "/gate/ai-tech/skin/skin-simulation",
            keyFeatures: isRTL
              ? [
                  "معاينات واقعية للبشرة قبل وبعد",
                  "محاكاة مخصصة لكل مستخدم",
                  "يبني الثقة في فعالية المنتج",
                  "تجربة تسوق تفاعلية وجذابة",
                ]
              : [
                  "Realistic before-and-after skin previews",
                  "Personalized simulations for each user",
                  "Builds trust in product effectiveness",
                  "Engaging, interactive shopping experience",
                ],
            howItWorks: isRTL
              ? [
                  "يظهر تأثيرات واقعية للترطيب، والإشراق، والنعومة فوراً على بشرة المستخدم.",
                  "يفهم لون البشرة، والملمس، والخطوط لتطبيق تأثيرات المنتج بدقة.",
                  "مفتاح مدمج لمقارنة البشرة الطبيعية مقابل تأثير المنتج المحاكى جنبًا إلى جنب.",
                ] // Adapted based on previous context.
              : [
                  "Uses AI to simulate skin improvements over time",
                  "Visualizes reduction in acne, wrinkles, or dark spots",
                  "Shows expected results based on product usage",
                  "Provides a split-screen comparison for clarity",
                ],
          },
        ]}
      />

      <SuiteLines
        locale={routeLocale}
        title={
          isRTL
            ? "لماذا تعمل مجموعة رؤى البشرة للعلامات التجارية الحديثة"
            : "Why Skin Insight Suite Works For Modern Brands"
        }
        image="/images/gate/ai-tech/face-analyser/hero2.png" // Update with specific image if needed
        features={[
          {
            id: 1,
            title: isRTL ? "ألهم للشراء" : "Inspire To Buy",
            description: isRTL
              ? "حوّل ما يراه المتسوقون إلى ما يشترونه"
              : "Turn what shoppers see into what they purchase",
            color: "#A44C58",
            position: "left",
          },
          {
            id: 2,
            title: isRTL ? "اكشف المزيد" : "Reveal More",
            description: isRTL
              ? "اعرض الجواهر الخفية التي قد يفوتها العملاء"
              : "Show hidden gems customers might miss",
            color: "#05C76C",
            position: "right",
          },
          {
            id: 3,
            title: isRTL ? "خيارات سهلة" : "Easy Choices",
            description: isRTL
              ? "عزز الثقة بمطابقات فورية ودقيقة"
              : "Boost confidence with instant, accurate matches",
            color: "#FFF200",
            position: "left",
          },
          {
            id: 4,
            title: isRTL ? "عزز الاكتشاف" : "Boost Discovery",
            description: isRTL
              ? "اجعل الكتالوج الخاص بك أكثر وضوحًا وملاءمة"
              : "Make your catalog more visible and relevant",
            color: "#EC9F06",
            position: "right",
          },
          {
            id: 5,
            title: isRTL ? "رؤى الاتجاهات" : "Trend Insights",
            description: isRTL
              ? "تتبع الأنماط التي تجذب الانتباه وتزيد المبيعات."
              : "Track what styles capture attention and drive sales.",
            color: "#62B5D1",
            position: "left",
          },
        ]} //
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
