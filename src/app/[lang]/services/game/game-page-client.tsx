"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import ServicesCarouselSection from "@/components/sections/services-carousel-section";
import WhyChooseSection from "@/components/templates/Games-why-choose";
import GameProcessSection from "@/components/sections/game-process-section";

interface GamePageClientProps {
  locale: string;
  dict: any;
}

export default function GamePageClient({ locale, dict }: GamePageClientProps) {
  const isArabic = locale === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-[#05142A]">
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* HERO SECTION */}
      <main className="mx-4 my-8 lg:mx-40 lg:my-16">
        <div className="mx-auto mb-12 flex w-full max-w-[1118px] flex-col items-center gap-6 text-center lg:mb-48">

          {/* Badge */}
          <div className="flex flex-col items-center gap-2">
            <div className="inline-flex items-center gap-[3px] border-t border-b border-r border-white/30 rounded-3xl bg-white/10 backdrop-blur-md px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span
                  className="text-base font-medium leading-5 font-montserrat bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #62B5D1 0%, #7CF79D 25%, #F7EC6F 50%, #F19648 75%, #A44C58 100%)",
                  }}
                >
                  {isArabic ? "بناء الألعاب" : "Build Games"}
                </span>
                <span className="text-base font-medium leading-6 text-[#F5F5F5] font-montserrat">
                  {isArabic ? "الخدمة" : "Service"}
                </span>
              </div>
            </div>

            {/* Title */}
            <h1 className="font-oxanium text-2xl font-semibold leading-tight text-white capitalize md:text-4xl lg:text-[40px]">
              {isArabic
                ? "تطوير ألعاب غامرة، جذابة، وجاهزة للسوق"
                : "Immersive, Engaging, and Market Ready Game Development"}
            </h1>
          </div>
        </div>

        {/* Images Container */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:gap-8">
          <div className="flex-1 rounded-[16px] border border-white/20 p-2">
            <img
              className="w-full rounded-[16px]"
              src="/images/services/game/hero1.png"
              alt="hero1"
            />
          </div>
          <div className="flex-1 rounded-[16px] border border-white/20 p-2 lg:-translate-y-32">
            <img
              className="w-full rounded-[16px]"
              src="/images/services/game/hero2.png"
              alt="hero2"
            />
          </div>
          <div className="flex-1 rounded-[16px] border border-white/20 p-2">
            <img
              className="w-full rounded-[16px]"
              src="/images/services/game/hero3.png"
              alt="hero3"
            />
          </div>
        </div>

        <div className="self-stretch inline-flex flex-col justify-start items-center gap-6">
          <div className="self-stretch text-center justify-start text-white text-xl font-medium font-['Montserrat'] leading-8">
            At Novagates, we bring your gaming vision to life with cutting-edge design, engaging gameplay, and powerful technology.
          </div>
          <GradientButton className="mx-auto " variant="gradient2">
            {isArabic ? "تواصل معنا" : "Contact Us"}
          </GradientButton>
        </div>
      </main>

      {/* WHY CHOOSE SECTION */}
      <WhyChooseSection locale={locale} isArabic={isArabic} />

      {/* CAROUSEL SECTION */}
      <ServicesCarouselSection
        title={isArabic ? "أنواع الألعاب التي نبنيها" : "Types Of Games We Build"}
        description={
          isArabic
            ? "أنشئ ألعاباً تجذب الجماهير وتجعلهم يعودون إليها مراراً وتكراراً."
            : "Create games that captivate audiences and keep them coming back."
        }
        items={[
          { id: 1, title: isArabic ? "الألعاب التعليمية" : "Educational Games", image: "/images/services/game/img1.png" },
          { id: 2, title: isArabic ? "ألعاب الهاتف المحمول" : "Mobile Games", image: "/images/services/game/img2.png" },
          { id: 3, title: isArabic ? "ألعاب الواقع المعزز والافتراضي" : "AR & VR Games", image: "/images/services/game/img3.png" },
          { id: 4, title: isArabic ? "ألعاب الكمبيوتر ووحدات التحكم" : "PC & Console Games", image: "/images/services/game/img4.png" },
          { id: 5, title: isArabic ? "الألعاب الترويجية" : "Promotional Games", image: "/images/services/game/img5.png" },
        ]}
      />

    <div className="bg-gray-950">
        <GameProcessSection locale={locale} isArabic={isArabic} />

         {/* CTA SECTION */}
        <section className="mx-4 my-8 lg:mx-28 lg:my-16">
          <div className="relative p-16 rounded-xl outline outline-[0.50px] outline-offset-[-0.50px] outline-white/40 backdrop-blur-lg bg-gradient-to-br from-white/5 to-white/0 flex flex-col justify-center items-center gap-8 overflow-hidden">

            {/* Blur background blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="w-96 h-96 absolute -left-3 -top-1 -rotate-[6.39deg] bg-[#051622] rounded-[100px] blur-[50px] opacity-80" />
              <div className="w-96 h-64 absolute left-[58px] top-[292px] -rotate-[6.39deg] bg-[#93C5FD] rounded-[100px] blur-[50px] opacity-60" />
              <div className="w-72 h-80 absolute left-[303px] -top-5 -rotate-[6.39deg] bg-neutral-100 rounded-[100px] blur-[50px] opacity-30" />
              <div className="w-96 h-96 absolute left-[534px] -top-10 -rotate-[6.39deg] bg-[#1B6FA8] rounded-[100px] blur-[50px] opacity-80" />
              <div className="w-96 h-64 absolute left-[606px] top-[254px] -rotate-[6.39deg] bg-[#93C5FD] rounded-[100px] blur-[50px] opacity-60" />
              <div className="w-72 h-80 absolute left-[851px] -top-14 -rotate-[6.39deg] bg-neutral-100 rounded-[100px] blur-[50px] opacity-30" />
            </div>

            {/* Badge */}
            <div className="relative z-10 px-4 py-3 bg-white/10 border-t-1 border-b-1 border-t-white/20 rounded-3xl inline-flex justify-center items-center gap-[3px]">
              <div className="flex items-center gap-1.5">
                <span className="text-center text-[#4AA0F7] text-lg font-semibold font-['Montserrat'] leading-7">Our</span>
                <span className="text-center text-[#F5F5F5] text-lg font-semibold font-['Montserrat'] leading-7">Services</span>
              </div>
            </div>

            {/* Text */}
            <div className="relative z-10 w-full max-w-[768px] flex flex-col items-center gap-5">
              <h2 className="self-stretch text-center text-white text-5xl font-semibold font-['Oxanium'] capitalize leading-[60px]">
                {isArabic ? "لنبدأ بناء لعبتك اليوم" : "Let's Build Your Game Today"}
              </h2>
              <p className="text-center text-[#FFE7E7] text-xl font-normal font-['Montserrat'] leading-8">
                {isArabic
                  ? "حول رؤيتك إلى لعبة ترفّه، تعلّم، وتلهم."
                  : "Turn your vision into a game that entertains, educates, and inspires"}
              </p>
            </div>

            {/* Button */}
            <div className="relative z-10">
              <GradientButton className="mx-auto" variant="gradient2">
                {isArabic ? "تواصل معنا" : "Contact Us"}
              </GradientButton>
            </div>

          </div>
        </section>
         <Footer dict={dict} locale={locale} />
      </div>

     
    </div>
  );
}