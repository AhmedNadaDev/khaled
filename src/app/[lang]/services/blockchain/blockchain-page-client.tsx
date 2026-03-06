"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import IndustriesSection from "@/components/sections/industries-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarousel from "@/components/sections/services-carousel-section";

interface BlockchainPageClientProps {
  locale: string;
  dict: any;
}

export default function BlockchainPageClient({
  locale,
  dict,
}: BlockchainPageClientProps) {
  const isArabic = locale === "ar";

  // Data for the Carousel with Ternary Translations
  const servicesItems = [
    {
      id: 1,
      title: isArabic
        ? "إنشاء شبكات البلوك تشين"
        : "Blockchain Network Creation",
      image: "/images/services/blockchain/img1.png",
    },
    {
      id: 2,
      title: isArabic ? "تطوير العقود الذكية" : "Smart Contract Development",
      image: "/images/services/blockchain/img2.png",
    },
    {
      id: 3,
      title: isArabic
        ? "تطوير التطبيقات اللامركزية (DApp)"
        : "DApp Development",
      image: "/images/demo/checker.png",
    },
    {
      id: 4,
      title: isArabic ? "حلول الـ NFT" : "NFT Solutions",
      image: "/images/services/blockchain/img3.png",
    },
    {
      id: 5,
      title: isArabic
        ? "تطوير محافظ العملات الرقمية"
        : "Crypto Wallet Development",
      image: "/images/services/blockchain/img4.png",
    },
  ];

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-hidden bg-[#05142A]"
    >
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* HERO SECTION */}
      <main className="relative flex min-h-[600px] items-center overflow-hidden bg-[#030014] pt-20 pb-20">
        {/* Background Image: 'end-0' handles LTR/RTL positioning automatically */}
        <div className="absolute inset-y-0 end-0 hidden w-full md:block md:w-2/3 lg:w-1/2">
          {/* scale-x-[-1] mirrors the image. If you want the checker pattern to flip in Arabic, keep it. 
              If the image should look identical, remove scale-x-[-1] conditionally. 
          */}
          <div className="h-full w-full scale-x-[-1] bg-[url('/images/demo/checker.png')] bg-cover bg-center bg-no-repeat" />
        </div>

        {/* Gradient Overlay: Handles RTL direction via 'rtl:bg-gradient-to-l' */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030014] via-[#030014]/90 to-transparent rtl:bg-gradient-to-l" />

        <div className="relative z-10 px-4 lg:px-20">
          <div className="max-w-[920px] space-y-6">
            <h2 className="font-oxanium text-4xl leading-tight font-semibold text-white capitalize md:text-5xl lg:text-6xl">
              {isArabic
                ? "حلول بلوك تشين آمنة ومستعدة للمستقبل"
                : "Secure and Future-Ready Blockchain Solutions"}
            </h2>

            <p className="max-w-[833px] text-lg font-medium text-gray-300 md:text-xl">
              {isArabic
                ? "تقنية البلوك تشين تُحدث تحولاً في الصناعات، ونحن هنا لمساعدتك في استغلال قوتها. نطور تقنيات بلوك تشين مخصصة توفر الأمان والشفافية والكفاءة المصممة خصيصًا لاحتياجات عملك."
                : "Blockchain is transforming industries and Novagates is here to help you harness its power. We develop custom blockchain technologies that deliver security, transparency, and efficiency tailored to your unique business needs."}
            </p>

            <div className="pt-2">
              <GradientButton variant="gradient2">
                {isArabic ? "تواصل معنا" : "Contact Us"}
              </GradientButton>
            </div>
          </div>
        </div>
      </main>

      {/* TECH IMAGES - Keeping your existing Responsive/RTL switching logic */}
      <img
        className="block w-full rtl:hidden"
        src="/images/services/blockchain/blockchain.png"
        alt="tech"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/blockchain/blockchain-ar.jpg"
        alt="tech"
      />

      {/* SERVICES CAROUSEL */}
      <ServicesCarousel
        title={
          isArabic
            ? "خدمات تطوير البلوك تشين لدينا"
            : "Our Blockchain Development Services"
        }
        description={
          isArabic
            ? "حلول بلوك تشين يقودها خبراء لتمنحك ميزة تنافسية"
            : "Expert-led blockchain solutions that give you a competitive edge"
        }
        items={servicesItems}
      />

      <img
        className="block w-full rtl:hidden"
        src="/images/services/blockchain/blockchain2.png"
        alt="blockchain2"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/blockchain/blockchain2-ar.jpg"
        alt="blockchain2"
      />

      {/* CTA SECTION */}
      <section className="mx-4 my-8 rounded-[12px] border-[0.5px] border-[#FFFFFF66] bg-[#0d1b31] p-6 lg:mx-28 lg:my-16 lg:p-16">
        <div className="mx-auto space-y-8 text-center">
          <div className="space-y-5">
            <h2 className="font-oxanium text-2xl font-semibold md:text-4xl">
              {isArabic
                ? "ابدأ بناء تقنية البلوك تشين الخاصة بك اليوم"
                : "Start Building Your Blockchain Technology Today"}
            </h2>
            <p className="mx-auto max-w-[840px] text-base text-[#FFE7E7] md:text-xl">
              {isArabic
                ? "النقلة النوعية الكبيرة القادمة في عملك قد تكون مدعومة بالبلوك تشين، دعنا نحقق ذلك."
                : "The next big breakthrough in your business could be powered by blockchain, let’s make it happen."}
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
