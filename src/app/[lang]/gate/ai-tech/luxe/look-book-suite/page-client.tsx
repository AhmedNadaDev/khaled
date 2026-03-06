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
            ? "حوّل الإلهام البصري إلى مشتريات فورية"
            : "Turn Visual Inspiration Into Instant Purchases"
        }
        description={
          isRTL
            ? "حل شامل لعرض إطلالات الجمال الكاملة. مدعوم بالذكاء الاصطناعي والواقع المعزز، يحول كيفية اكتشاف العملاء، وتجربتهم، وتسوقهم للأنماط المنسقة عبر المكياج والإكسسوارات."
            : "All-in-one solution for showcasing complete beauty looks. Powered by AI and AR, it transforms how customers discover, try on, and shop curated styles across makeup and accessories"
        } //
        imageUrl="/images/gate/ai-tech/look-book/img.png" // Update with correct hero image
        gateName={isRTL ? "مجموعة لوك بوك" : "Look Book"}
        gateType={isRTL ? "مجموعة" : "Suite"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <AISuiteCarousel
        locale={routeLocale}
        title={isRTL ? "الأسلوب ينبض بالحياة" : "Style Comes Alive"}
        description={
          isRTL
            ? "حوّل مجموعات المنتجات إلى إطلالات ملهمة وقابلة للتسوق."
            : "Turn product sets into shoppable, inspiring looks"
        } //
        slidesProp={[
          {
            key: "shop-makeup",
            title: isRTL ? "تسوق المكياج" : "Shop The Makeup",
            subtitle: isRTL
              ? "اكتشف وتسوق إطلالات المكياج الكاملة"
              : "Customers can explore styled makeup sets and shop them directly, product by product or all together",
            image: "/images/gate/ai-tech/shop-makeup/1.png", // Update path
            link: "/gate/ai-tech/luxe/look-book-suite/shop-makeup",
            keyFeatures: isRTL
              ? [
                  "تصور كامل لمكياج الوجه",
                  "وظيفة النقر للتجربة والنقر للإضافة للسلة",
                  "شراء مظهر المكياج الكامل بنقرة واحدة",
                  "يعمل عبر الويب، التطبيق، الكشك، أو المرآة",
                ]
              : [
                  "Full-face makeup visualization",
                  "Tap-to-Try-On and tap-to-cart functionality",
                  "One-click complete makeup look purchase",
                  "Works across web, app, kiosk, or mirror",
                ],
            howItWorks: isRTL
              ? [
                  "يتم عرض كل مظهر كمجموعة مكياج كاملة منسقة",
                  "كل منتج (أحمر شفاه، ظلال عيون، كريم أساس، إلخ) مرتبط بالكتالوج الخاص بك",
                  "يمكن للمستخدمين النقر، والتجربة الافتراضية، وإضافة العناصر إلى عربة التسوق فورًا",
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
            key: "shop-accessories",
            title: isRTL ? "تسوق الإكسسوارات" : "Shop The Accessories",
            subtitle: isRTL
              ? "اكتشف مجموعات الإكسسوارات المنسقة"
              : "Customers can explore styled accessory combinations and shop them directly, piece by piece or as a full set",
            image: "/images/gate/ai-tech/shop-accessories/1.png", // Update path
            link: "/gate/ai-tech/luxe/look-book-suite/shop-accessories",
            keyFeatures: isRTL
              ? [
                  "تصور كامل لمجموعة الإكسسوارات",
                  "وظيفة النقر للإضافة للسلة لكل عنصر",
                  "خيار شراء المجموعة الكاملة بنقرة واحدة",
                  "يعمل عبر الويب، التطبيق، الكشك، أو المرآة",
                ]
              : [
                  "Full accessory set visualization",
                  "Tap-to-cart functionality for each item",
                  "One-click complete set purchase option",
                  "Works across web, app, kiosk, or mirror",
                ],
            howItWorks: isRTL
              ? [
                  "يتم عرض كل مظهر كمجموعة إكسسوارات كاملة منسقة",
                  "كل منتج (أحمر شفاه، ظلال عيون، كريم أساس، إلخ) مرتبط بالكتالوج الخاص بك",
                  "يمكن للمستخدمين النقر، والتجربة الافتراضية، وإضافة العناصر إلى عربة التسوق فورًا",
                  "اختر منتجات فردية أو اشترِ مظهر المكياج بالكامل بنقرة واحدة",
                ]
              : [
                  "Each look is displayed as a full-face styled makeup set",
                  "Every product (lipstick, eyeshadow, foundation, etc.) is linked to your catalog",
                  "Users can click, virtually try on, and add items to cart instantly",
                  "Choose individual products or buy the entire makeup look in one tap",
                ],
          },
        ]}
      />

      <SuiteLines
        locale={routeLocale}
        title={
          isRTL
            ? "كتاب الإطلالات المثالي للتجارة البصرية"
            : "Look Book Perfect For Visual Commerce"
        }
        image="/images/gate/ai-tech/face-analyser/hero2.png" // Update with specific image if needed
        features={[
          {
            id: 1,
            title: isRTL ? "تصفح أكثر" : "More Browsing",
            description: isRTL
              ? "اجعل المتسوقين يستكشفون الكتالوج لفترة أطول."
              : "Keep shoppers exploring your catalog longer.",
            color: "#A44C58",
            position: "left",
          },
          {
            id: 2,
            title: isRTL ? "سلات أكبر" : "Bigger Baskets",
            description: isRTL
              ? "دع العملاء يرون المظهر الكامل قبل الشراء."
              : "Let customers see the complete look before buying.",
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
            title: isRTL ? "قصص أقوى" : "Stronger Stories",
            description: isRTL
              ? "حول المرئيات إلى تجارب تفاعلية جاهزة للتسوق."
              : "Turn visuals into interactive, shop-ready experiences.",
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
