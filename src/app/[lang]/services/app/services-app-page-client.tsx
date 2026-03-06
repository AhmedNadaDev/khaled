"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarouselSection from "@/components/sections/services-carousel-section";

import ServicesAppHero from "../../../../components/sections/services/app/services-app-hero";
import ServicesAppFeatures from "../../../../components/sections/services/app/services-app-features";
import ServicesAppProcess from "../../../../components/sections/services/app/services-app-process";
import ServicesAppCta from "../../../../components/sections/services/app/services-app-cta";

interface ServicesAppPageClientProps {
  locale: string;
  dict: any;
}

export default function ServicesAppPageClient({
  locale,
  dict,
}: ServicesAppPageClientProps) {
  const isArabic = locale === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-[#05142A]">
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* HERO SECTION */}
      <ServicesAppHero isArabic={isArabic} />

      {/* FEATURES SECTION */}
      <ServicesAppFeatures isArabic={isArabic} />

      {/* CAROUSEL SECTION */}
      <ServicesCarouselSection
        title={
          isArabic
            ? "أنواع التطبيقات التي نبنيها"
            : "Types of Applications We Build"
        }
        description={
          isArabic
            ? "من حلول المؤسسات إلى تطبيقات المستهلكين، نغطي كل المجالات"
            : "From enterprise solutions to consumer apps, we cover every domain"
        }
        items={[
          {
            id: 1,
            title: isArabic ? "تطبيقات الجوال" : "Mobile Applications",
            image: "/images/services/app/img.png",
          },
          {
            id: 2,
            title: isArabic ? "تطبيقات الويب" : "Web Applications",
            image: "/images/services/app/img2.png",
          },
          {
            id: 3,
            title: isArabic ? "تطبيقات المؤسسات" : "Enterprise Application",
            image: "/images/services/app/img3.png",
          },
          {
            id: 4,
            title: isArabic
              ? "تطبيقات التجارة الإلكترونية"
              : "E-Commerce Applications",
            image: "/images/services/app/img4.png",
          },
          {
            id: 5,
            title: isArabic
              ? "تطبيقات الواقع المعزز والافتراضي"
              : "AR/VR Applications",
            image: "/images/services/app/img5.png",
          },
          {
            id: 6,
            title: isArabic
              ? "تطبيقات مدعومة بالذكاء الاصطناعي"
              : "AI-Powered Applications",
            image: "/images/services/app/img6.png",
          },
        ]}
      />

      {/* PROCESS SECTION */}
      <ServicesAppProcess isArabic={isArabic} />

      {/* CTA SECTION */}
      <ServicesAppCta isArabic={isArabic} />

      <Footer dict={dict} locale={locale} />
    </div>
  );
}
