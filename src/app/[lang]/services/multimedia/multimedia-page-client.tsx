"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarouselSection from "@/components/sections/services-carousel-section";

interface MultimediaPageClientProps {
  locale: string;
  dict: any;
}

export default function MultimediaPageClient({
  locale,
  dict,
}: MultimediaPageClientProps) {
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
            <h2 className="font-oxanium mx-auto max-w-[831px] text-3xl leading-tight font-bold text-white md:text-5xl">
              {isArabic
                ? "تطبيقات وسائط متعددة جذابة، تفاعلية، وعالية الأداء"
                : "Engaging, Interactive, and High-Performance Multimedia Applications"}
            </h2>
            {/* Mobile: text-base | Large: text-lg */}
            <p className="mx-auto max-w-[1141px] text-base text-gray-300 md:text-lg">
              {isArabic
                ? "من بث الفيديو والوسائط التفاعلية إلى تجارب الواقع المعزز، تم تصميم تطبيقات الوسائط المتعددة لدينا للترفيه والإعلام والمشاركة عبر جميع الأجهزة."
                : "From video streaming and interactive media to augmented reality experiences, our multimedia applications are designed to entertain, inform, and engage across all devices."}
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
        src="/images/services/multimedia/multimedia.png"
        alt="multimedia"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/multimedia/multimedia-ar.jpg"
        alt="multimedia"
      />

      {/* CAROUSEL SECTION */}
      <ServicesCarouselSection
        title={
          isArabic
            ? "أنواع تطبيقات الوسائط المتعددة التي نبنيها"
            : "Types of Multimedia Apps We Build"
        }
        description={
          isArabic
            ? "مصممة لتتوافق مع هوية علامتك التجارية واحتياجات جمهورك."
            : "Designed to match your brand identity and audience needs."
        }
        items={[
          {
            id: 1,
            title: isArabic ? "منصات البث" : "Streaming Platforms",
            image: "/images/services/multimedia/img1.png",
          },
          {
            id: 2,
            title: isArabic
              ? "تطبيقات الواقع المعزز/الافتراضي"
              : "AR/VR Multimedia Apps",
            image: "/images/services/multimedia/img2.png",
          },
          {
            id: 3,
            title: isArabic
              ? "تطبيقات الوسائط التعليمية"
              : "Educational Media Apps",
            image: "/images/services/multimedia/img3.png",
          },
          {
            id: 4,
            title: isArabic ? "تطبيقات تحرير الوسائط" : "Media Editing Apps",
            image: "/images/services/multimedia/img4.png",
          },
          {
            id: 5,
            title: isArabic
              ? "وسائل التواصل ومشاركة المحتوى"
              : "Social Media & Content Sharing",
            image: "/images/demo/checker.png",
          },
          {
            id: 6,
            title: isArabic ? "مراكز الترفيه" : "Entertainment Hubs",
            image: "/images/services/multimedia/img5.png",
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
                ? "لنبدأ بناء تطبيق الوسائط المتعددة الخاص بك اليوم"
                : "Let’s Build Your Multimedia App Today"}
            </h2>
            {/* Mobile: text-base | Large: text-xl */}
            <p className="mx-auto max-w-[840px] text-base text-[#FFE7E7] md:text-xl">
              {isArabic
                ? "حول رؤيتك إلى تطبيق يجذب الانتباه ويحقق النتائج."
                : "Turn your vision into an app that captivates and converts."}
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
