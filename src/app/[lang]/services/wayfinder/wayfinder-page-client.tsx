"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarouselSection from "@/components/sections/services-carousel-section";

interface WayfinderPageClientProps {
  locale: string;
  dict: any;
}

export default function WayfinderPageClient({
  locale,
  dict,
}: WayfinderPageClientProps) {
  const isArabic = locale === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-[#05142A]">
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* HERO SECTION */}
      {/* Mobile: mx-4 mt-8 min-h-[500px] | Large: mx-20 mt-16 min-h-[721px] */}
      <main className="relative mx-4 mt-8 min-h-[500px] overflow-hidden rounded-3xl border border-white/10 bg-[#0B1120] lg:mx-20 lg:mt-16 lg:min-h-[721px]">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[url('/images/demo/checker.png')] [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] bg-center bg-repeat [mask-composite:intersect] opacity-30 [-webkit-mask-composite:source-in]" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-12 lg:pb-20">
          <div className="mx-auto mb-8 space-y-4 text-center">
            {/* Mobile: text-3xl | Large: text-5xl */}
            <h2 className="font-oxanium mx-auto text-3xl leading-tight font-bold text-white md:text-5xl">
              {isArabic
                ? "تنقل سلس للمساحات المعقدة"
                : "Seamless Navigation For Complex Spaces"}
            </h2>
            {/* Mobile: text-base | Large: text-lg */}
            <p className="mx-auto max-w-[1141px] text-base text-gray-300 md:text-lg">
              {isArabic
                ? "في الأماكن الكبيرة – المراكز التجارية، المطارات، المستشفيات، الجامعات، المعارض – قد يعني الضياع فوات الفرص. ترشد تطبيقات Wayfinder زوارك بتنقل ذكي وتفاعلي، مما يضمن وصولهم دائمًا إلى وجهتهم."
                : "In large venues – malls, airports, hospitals, campuses, exhibitions – getting lost can mean missed opportunities. Our Wayfinder Apps guide visitors with intelligent, interactive navigation, ensuring they always find where they need to go."}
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
        src="/images/services/wayfinder/wayfinder.png"
        alt="wayfinder"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/wayfinder/wayfinder-ar.jpg"
        alt="wayfinder"
      />

      {/* CAROUSEL SECTION */}
      <ServicesCarouselSection
        title={
          isArabic
            ? "أين تصنع تطبيقات Wayfinder فرقاً"
            : "Where Wayfinder Apps Make An Impact"
        }
        description={
          isArabic
            ? "أرشد زوارك بتنقل ذكي وتفاعلي خطوة بخطوة."
            : "Guide your visitors with intelligent, interactive, step-by-step navigation."
        }
        items={[
          {
            id: 1,
            title: isArabic ? "مراكز التسوق" : "Shopping Malls",
            image: "/images/demo/checker.png",
          },
          {
            id: 2,
            title: isArabic
              ? "المطارات ومراكز النقل"
              : "Airports & Transport Hubs",
            image: "/images/services/wayfinder/img1.png",
          },
          {
            id: 3,
            title: isArabic ? "المراكز الطبية" : "Medical Centers",
            image: "/images/services/wayfinder/img2.png",
          },
          {
            id: 4,
            title: isArabic
              ? "الجامعات والحرم الجامعي"
              : "Universities & Campuses",
            image: "/images/services/wayfinder/img3.png",
          },
          {
            id: 5,
            title: isArabic ? "المعارض والفعاليات" : "Exhibitions & Events",
            image: "/images/services/wayfinder/img4.png",
          },
        ]}
      />

      <img
        className="block w-full rtl:hidden"
        src="/images/services/multimedia/multimedia2.png"
        alt="multimedia2"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/multimedia/multimedia2-ar.jpg"
        alt="multimedia2"
      />

      {/* CTA SECTION */}
      {/* Mobile: mx-4 my-8 p-6 | Large: mx-28 my-16 p-16 */}
      <section className="mx-4 my-8 rounded-[12px] border-[0.5px] border-[#FFFFFF66] bg-[#0d1b31] p-6 lg:mx-28 lg:my-16 lg:p-16">
        <div className="mx-auto space-y-8 text-center">
          <div className="space-y-5">
            {/* Mobile: text-2xl | Large: text-4xl */}
            <h2 className="font-oxanium text-2xl font-semibold md:text-4xl">
              {isArabic
                ? "لنبدأ بناء تطبيق Wayfinder الخاص بك اليوم"
                : "Let’s Build Your Wayfinder App Today"}
            </h2>
            {/* Mobile: text-base | Large: text-xl */}
            <p className="mx-auto max-w-[840px] text-base text-[#FFE7E7] md:text-xl">
              {isArabic
                ? "وجه زوارك إلى كل وجهة بكل سهولة."
                : "Guide your visitors to every destination effortlessly."}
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
