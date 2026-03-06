"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarouselSection from "@/components/sections/services-carousel-section";

interface FrameworkPageClientProps {
  locale: string;
  dict: any;
}

export default function FrameworkPageClient({
  locale,
  dict,
}: FrameworkPageClientProps) {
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
                ? "أطر تطوير مخصصة لاحتياجات العمل الفريدة"
                : "Tailored Development Frameworks For Unique Business Needs"}
            </h2>
            {/* Mobile: text-base | Large: text-lg */}
            <p className="mx-auto max-w-2xl text-base text-gray-300 md:text-lg">
              {isArabic
                ? "نحن نصمم ونبني أطر عمل مخصصة من الصفر، مما يمنحك الأساس المثالي للتطوير والتوسع والابتكار بلا حدود."
                : "We design and build customized frameworks from the ground up, giving you the perfect foundation to develop, scale, and innovate without limits."}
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
        src="/images/services/framework/framework.png"
        alt="framework"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/framework/framework-ar.jpg"
        alt="framework"
      />

      {/* CAROUSEL SECTION */}
      <ServicesCarouselSection
        title={
          isArabic
            ? "حلول أطر العمل المخصصة التي نقدمها"
            : "Custom Framework Solutions We Deliver"
        }
        description={
          isArabic
            ? "أطر عمل مصممة خصيصًا لتمكين أهدافك التطويرية."
            : "Customized frameworks designed to empower your specific development goals."
        }
        items={[
          {
            id: 1,
            title: isArabic
              ? "أطر تطوير التطبيقات"
              : "Application Development Frameworks",
            image: "/images/services/framework/img1.png",
          },
          {
            id: 2,
            title: isArabic
              ? "أطر الذكاء الاصطناعي والواقع المعزز والافتراضي"
              : "AI, AR, & VR Frameworks",
            image: "/images/services/framework/img2.png",
          },
          {
            id: 3,
            title: isArabic
              ? "أطر التجارة الإلكترونية"
              : "E-Commerce Frameworks",
            image: "/images/services/framework/img3.png",
          },
          {
            id: 4,
            title: isArabic
              ? "أطر برمجيات المؤسسات"
              : "Enterprise Software Frameworks",
            image: "/images/services/framework/img4.png",
          },
          {
            id: 5,
            title: isArabic
              ? "الأطر المعتمدة على واجهات برمجة التطبيقات"
              : "API-Driven Frameworks",
            image: "/images/services/framework/img5.png",
          },
        ]}
      />

      <img
        className="block w-full rtl:hidden"
        src="/images/services/framework/framework2.png"
        alt="framework2"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/framework/framework2-ar.jpg"
        alt="framework2"
      />

      {/* CTA SECTION */}
      {/* Mobile: mx-4 my-8 p-6 | Large: mx-28 my-16 p-16 */}
      <section className="mx-4 my-8 rounded-[12px] border-[0.5px] border-[#FFFFFF66] bg-[#0d1b31] p-6 lg:mx-28 lg:my-16 lg:p-16">
        <div className="mx-auto space-y-8 text-center">
          <div className="space-y-5">
            {/* Mobile: text-2xl | Large: text-4xl */}
            <h2 className="font-oxanium text-2xl font-semibold md:text-4xl">
              {isArabic
                ? "إطار عمل مبني لرؤيتك"
                : "A Framework Built For Your Vision"}
            </h2>
            {/* Mobile: text-base | Large: text-xl */}
            <p className="mx-auto max-w-[840px] text-base text-[#FFE7E7] md:text-xl">
              {isArabic
                ? "مع إطار عمل مخصص، أنت غير مقيد بالأنظمة الجاهزة، بل متمكن من الابتكار بشروطك الخاصة."
                : "With a customized framework, you’re not limited by pre-built systems, you’re empowered to innovate on your own terms."}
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
