"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarouselSection from "@/components/sections/services-carousel-section";

interface BackendPageClientProps {
  locale: string;
  dict: any;
}

export default function BackendPageClient({
  locale,
  dict,
}: BackendPageClientProps) {
  const isArabic = locale === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-[#05142A]">
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* HERO SECTION */}
      {/* Mobile: mx-4 mt-8 min-h-[500px] | Large: mx-20 mt-16 min-h-[721px] */}
      <main className="relative mx-4 mt-8 min-h-[500px] overflow-hidden rounded-3xl border border-white/10 bg-[#0B1120] lg:mx-20 lg:mt-16 lg:min-h-[721px]">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[url('/images/demo/checker.png')] [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] bg-center bg-repeat [mask-composite:intersect] opacity-30 [-webkit-mask-composite:source-in]" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-12 lg:pb-20">
          <div className="mx-auto mb-8 max-w-[831px] space-y-4 text-center">
            {/* Mobile: text-3xl | Large: text-5xl */}
            <h2 className="font-oxanium text-3xl leading-tight font-bold text-white md:text-5xl">
              {isArabic
                ? "عزز منصتك بأساس قوي وقابل للتوسع"
                : "Power Your Platform With A Strong, Scalable Core"}
            </h2>
            {/* Mobile: text-base | Large: text-lg */}
            <p className="mx-auto max-w-2xl text-base text-gray-300 md:text-lg">
              {isArabic
                ? "خلف كل تجربة رقمية سلسة يكمن نظام خلفي قوي يضمن الأداء، الأمان، والموثوقية."
                : "Behind every smooth digital experience is a robust backend system that ensures performance, security, and reliability."}
            </p>
          </div>
          <div className="relative">
            <GradientButton className="mx-auto" variant="gradient2">
              {isArabic ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
          </div>
        </div>
      </main>

      <img
        className="block w-full rtl:hidden"
        src="/images/services/backend/backend.png"
        alt="backend"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/backend/backend-ar.jpg"
        alt="backend"
      />

      {/* CAROUSEL SECTION */}
      <ServicesCarouselSection
        title={
          isArabic ? "حلول برمجية خلفية نقدمها" : "Backend Solutions We Deliver"
        }
        description={
          isArabic
            ? "حلول خلفية توفر موثوقية وسرعة لا مثيل لها."
            : "Backend solutions that deliver unmatched reliability and speed."
        }
        items={[
          {
            id: 1,
            title: isArabic
              ? "واجهات برمجة التطبيقات (APIs) المخصصة والتكامل"
              : "Custom APIs & Integrations",
            image: "/images/services/backend/img1.png",
          },
          {
            id: 2,
            title: isArabic
              ? "هيكلة قواعد البيانات وتحسينها"
              : "Database Architecture & Optimization",
            image: "/images/services/backend/img2.png",
          },
          {
            id: 3,
            title: isArabic
              ? "البنية التحتية السحابية"
              : "Cloud Infrastructure",
            image: "/images/services/backend/img3.png",
          },
          {
            id: 4,
            title: isArabic
              ? "أنظمة التجارة الإلكترونية الخلفية"
              : "E-Commerce Backends",
            image: "/images/services/backend/img4.png",
          },
          {
            id: 5,
            title: isArabic ? "أنظمة المؤسسات" : "Enterprise Systems",
            image: "/images/services/backend/img5.png",
          },
        ]}
      />

      <img
        className="block w-full rtl:hidden"
        src="/images/services/backend/backend2.png"
        alt="backend2"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/backend/backend2-ar.jpg"
        alt="backend2"
      />

      {/* CTA SECTION */}
      {/* Mobile: mx-4 my-8 p-6 | Large: mx-28 my-16 p-16 */}
      <section className="mx-4 my-8 rounded-[12px] border-[0.5px] border-[#FFFFFF66] bg-[#0d1b31] p-6 lg:mx-28 lg:my-16 lg:p-16">
        <div className="mx-auto space-y-8 text-center">
          <div className="space-y-5">
            {/* Mobile: text-2xl | Large: text-4xl */}
            <h2 className="font-oxanium text-2xl font-semibold md:text-4xl">
              {isArabic
                ? "دعنا ندعم فكرتك الكبيرة القادمة"
                : "Let’s Power Your Next Big Idea"}
            </h2>
            {/* Mobile: text-base | Large: text-xl */}
            <p className="mx-auto max-w-[840px] text-base text-[#FFE7E7] md:text-xl">
              {isArabic
                ? "تحدث مع فريق تطوير الواجهات الخلفية وابدأ في بناء بنيتك التحتية عالية الأداء."
                : "Talk to our backend development team and start building your high-performance infrastructure."}
            </p>
          </div>
          <GradientButton className="mx-auto" variant="gradient2">
            {isArabic ? "تواصل معنا" : "Contact Us"}
          </GradientButton>
        </div>
      </section>

      <Footer dict={dict} locale={locale} />
    </div>
  );
}
