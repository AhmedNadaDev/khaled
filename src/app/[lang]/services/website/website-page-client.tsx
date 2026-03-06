"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarouselSection from "@/components/sections/services-carousel-section";

interface WebsitePageClientProps {
  locale: string;
  dict: any;
}

export default function WebsitePageClient({
  locale,
  dict,
}: WebsitePageClientProps) {
  const isArabic = locale === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-[#05142A]">
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* HERO SECTION */}
      {/* Mobile: mx-4 flex-col-reverse gap-8 | Large: mx-20 flex-row gap-4 */}
      <main className="mx-4 mt-8 flex flex-col-reverse items-center gap-8 lg:mx-20 lg:mt-0 lg:flex-row lg:gap-4">
        <div className="flex-1 space-y-6 text-center lg:space-y-8 lg:text-start">
          <div className="space-y-4">
            {/* Mobile: text-3xl | Large: text-5xl */}
            <h2 className="font-oxanium text-3xl leading-tight font-semibold capitalize md:text-5xl">
              {isArabic
                ? "مواقع ويب قوية ومخصصة تحقق نتائج حقيقية"
                : "Powerful, Custom-Built Websites That Drive Results"}
            </h2>
            {/* Mobile: text-base | Large: text-lg */}
            <p className="text-base font-medium text-gray-300 md:text-lg">
              {isArabic
                ? "موقعك الإلكتروني هو أكثر من مجرد عنوان رقمي، إنه القلب النابض لوجودك على الإنترنت."
                : "Your website is more than just a digital address, it’s the heart of your online presence"}
            </p>
          </div>
          <div className="flex justify-center lg:justify-start">
            <GradientButton variant="gradient2">
              {isArabic ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
          </div>
        </div>
        <img
          className="w-full max-w-[500px] flex-1 object-contain lg:max-h-[514px] lg:max-w-none"
          src="/images/demo/checker.png"
          alt="checker"
        />
      </main>

      <img
        className="block w-full rtl:hidden"
        src="/images/services/website/website.png"
        alt="website"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/website/website-ar.jpg"
        alt="website"
      />

      {/* CAROUSEL SECTION */}
      <ServicesCarouselSection
        title={
          isArabic ? "حلول المواقع التي نقدمها" : "Website Solutions We Deliver"
        }
        description={
          isArabic
            ? "بناء مواقع ويب عالية الأداء، مذهلة بصريًا، ومصممة باستراتيجية محكمة."
            : "Build high-performance, visually stunning, and strategically designed websites."
        }
        items={[
          {
            id: 1,
            title: isArabic ? "مواقع الشركات" : "Corporate Websites",
            image: "/images/services/website/img.png",
          },
          {
            id: 2,
            title: isArabic
              ? "مواقع التجارة الإلكترونية"
              : "E-Commerce Websites",
            image: "/images/services/website/img2.png",
          },
          {
            id: 3,
            title: isArabic
              ? "صفحات الهبوط والمواقع المصغرة"
              : "Landing Pages & Microsites",
            image: "/images/services/website/img3.png",
          },
          {
            id: 4,
            title: isArabic
              ? "معارض الأعمال والهوية التجارية"
              : "Portfolio & Branding",
            image: "/images/services/website/img4.png",
          },
          {
            id: 5,
            title: isArabic ? "تطبيقات الويب" : "Web Applications",
            image: "/images/services/website/img5.png",
          },
        ]}
      />

      <img
        className="block w-full rtl:hidden"
        src="/images/services/website/website2.png"
        alt="website2"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/website/website2-ar.jpg"
        alt="website2"
      />

      {/* CTA SECTION */}
      {/* Mobile: mx-4 my-8 p-6 | Large: mx-28 my-16 p-16 */}
      <section className="mx-4 my-8 rounded-[12px] border-[0.5px] border-[#FFFFFF66] bg-[#0d1b31] p-6 lg:mx-28 lg:my-16 lg:p-16">
        <div className="mx-auto space-y-8 text-center">
          <div className="space-y-5">
            {/* Mobile: text-2xl | Large: text-4xl */}
            <h2 className="font-oxanium text-2xl font-semibold md:text-4xl">
              {isArabic
                ? "دعنا نبني موقعك اليوم"
                : "Let’s Build Your Website Today"}
            </h2>
            {/* Mobile: text-base | Large: text-xl */}
            <p className="mx-auto max-w-[840px] text-base text-[#FFE7E7] md:text-xl">
              {isArabic
                ? "أنشئ مواقع تلهم الثقة، تجذب العملاء، وتقود إلى نتائج قابلة للقياس."
                : "Create websites that inspire trust, attract customers, and drive measurable results."}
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
