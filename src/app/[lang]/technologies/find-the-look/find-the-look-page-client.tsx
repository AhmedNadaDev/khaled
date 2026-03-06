"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HeroSection from "../section/HeroSection";
import HowItWorkSection from "../section/HowItWorkSection";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import GradientButton from "@/components/button/gradient-button";

interface FaceAnalyzerPageClientProps {
  dict: any;
  locale: string;
}

export default function FindTheLookPageClient({
  dict,
  locale,
}: FaceAnalyzerPageClientProps) {
  const isRTL = locale === "ar";
 
  const contentDisplayWithImages = dict.findTheLook.howItWorks.display.map(
    (item, index) => {
 
      const images =
        index === 0
          ? [
              "/images/technologies/find-the-look (5).png",
              "/images/technologies/find-the-look (6).png",
              "/images/technologies/find-the-look (4).png",
            ]
          : [
              "/images/technologies/find-the-look (3).png",
              "/images/technologies/find-the-look (2).png",
              "/images/technologies/find-the-look (1).png",
            ];

      return { ...item, images };
    },
  );
  return (
    <div
      className="text-nova-text-light bg-nova-dark min-h-screen"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <NovaGatesNavbar
        dict={dict}
        locale={locale}
      />

      <HeroSection
        imageUrl="/images/checker2.png"
        title={dict.findTheLook.hero.title}
        subTitle={dict.findTheLook.hero.description}
        tryDemoUrl=""
        viewTechnologyUrl=""
        tryDemo={dict.findTheLook.hero.tryDemo}
        viewTechnology={dict.findTheLook.hero.viewTechnology}
        locale={locale}
      />

      <HowItWorkSection
        dict={dict}
        locale={locale}
        title={dict.findTheLook.howItWorks.title}
        content={dict.findTheLook.howItWorks.steps}
        contentDisplay={contentDisplayWithImages}
      />
      <TechLaunchSection
        accentColor="#02FEE4"
        dict={dict}
        locale={locale}
        title={
          isRTL
            ? "هل أنت مستعد لإطلاق تقنيات نوڤاجيتس؟"
            : "Are You Ready To Launch Novagates Technologies?"
        }
        subtitle={
          isRTL
            ? "نوفر أدوات تطوير البرمجيات (SDKs) والإضافات البرمجية لضمان تكامل سلس مع مواقع الويب وتطبيقات الهاتف المحمول. سواء كنت تدير متجراً إلكترونياً أو تطبيقاً للجوال، فنحن نوفر لك الحلول المتكاملة التي تحتاجها."
            : "SDKs and plugins for smooth integration in websites & mobile applications whether you're running an online store or a mobile app, we've got you covered."
        }
        button={
          <>
            <GradientButton variant="gradient2" className="hidden sm:block">
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
            <GradientButton
              variant="gradient2"
              className="sm:hidden"
              fullWidth={true}
            >
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
          </>
        }
      />

      <Footer dict={dict} locale={locale} />
    </div>
  );
}
