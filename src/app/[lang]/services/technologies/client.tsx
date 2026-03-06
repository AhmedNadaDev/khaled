"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import IndustriesSection from "@/components/sections/industries-section";
import NovaGatesNavbar from "@/components/nav/navbar";

// import ServicesCarouselSection from "@/components/sections/services-carousel-section"; // Unused in provided snippet

const StarsIcon = () => {
  return (
    <svg
      width="21"
      height="22"
      viewBox="0 0 21 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.5 0L13.9615 1.60879C14.7132 4.23462 16.7654 6.28681 19.3912 7.03846L21 7.5L19.3912 7.96154C16.7654 8.71319 14.7132 10.7654 13.9615 13.3912L13.5 15L13.0385 13.3912C12.2868 10.7654 10.2346 8.71319 7.60879 7.96154L6 7.5L7.60879 7.03846C10.2346 6.28681 12.2868 4.23462 13.0385 1.60879L13.5 0Z"
        fill="white"
      />
      <path
        d="M5 12L5.30769 13.0725C5.80879 14.822 7.17802 16.1912 8.92747 16.6923L10 17L8.92747 17.3077C7.17802 17.8088 5.80879 19.178 5.30769 20.9275L5 22L4.69231 20.9275C4.19121 19.178 2.82198 17.8088 1.07253 17.3077L0 17L1.07253 16.6923C2.82198 16.1912 4.19121 14.822 4.69231 13.0725L5 12Z"
        fill="white"
      />
      <path
        d="M3 0L3.18461 0.643517C3.48527 1.69319 4.30681 2.51473 5.35648 2.81539L6 3L5.35648 3.18461C4.30681 3.48527 3.48527 4.30681 3.18461 5.35648L3 6L2.81539 5.35648C2.51473 4.30681 1.69319 3.48527 0.643517 3.18461L0 3L0.643517 2.81539C1.69319 2.51473 2.51473 1.69319 2.81539 0.643517L3 0Z"
        fill="white"
      />
    </svg>
  );
};

const AIBulb = () => (
  <svg
    width="724"
    height="703"
    viewBox="0 0 724 703"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute -top-36 -left-56 z-0 opacity-75"
  >
    <g opacity="0.75" filter="url(#filter0_f_5068_37144)">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M291.447 123.737C230.491 142.16 173.855 164.542 129.787 206.298C79.4736 253.971 20.5148 308.941 30.5841 370.911C40.5955 432.525 121.693 455.127 176.456 493.513C236.057 535.291 287.915 569.443 366.259 560.947C445.305 552.374 484.504 517.443 523.636 455.86C523.636 407.774 511.966 351.655 511.966 301.274C513.087 229.011 498.078 206.298 469.441 148.446C403.839 106.958 371.192 99.6361 291.447 123.737Z"
        fill="#413DB5"
      />
    </g>
    <defs>
      <filter
        id="filter0_f_5068_37144"
        x="-170.549"
        y="-89.9758"
        width="894.184"
        height="852.229"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          stdDeviation="100"
          result="effect1_foregroundBlur_5068_37144"
        />
      </filter>
    </defs>
  </svg>
);

const ARBulb = () => (
  <svg
    width="1240"
    height="703"
    viewBox="0 0 1240 703"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute -top-36 -left-96 z-0 opacity-75"
  >
    <g opacity="0.75" filter="url(#filter0_f_5068_37149)">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1031.4 359.626C1013.79 419.432 987.663 475.699 922.201 522.712C847.462 576.387 761.54 639.167 643.897 637.92C526.932 636.681 463.005 563.369 376.959 516.935C283.31 466.398 205.905 422.135 200.39 347.284C194.826 271.763 248.955 230.238 352.521 185.238C441.686 178.853 548.913 182.383 642.333 175.693C776.021 165.041 822.213 176.149 937.259 195.415C1032 251.637 1054.44 281.386 1031.4 359.626Z"
        fill="#BF32AC"
      />
    </g>
    <defs>
      <filter
        id="filter0_f_5068_37149"
        x="0"
        y="-28.4445"
        width="1239.76"
        height="866.383"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          stdDeviation="100"
          result="effect1_foregroundBlur_5068_37149"
        />
      </filter>
    </defs>
  </svg>
);

const VRBulb = () => (
  <svg
    width="744"
    height="703"
    viewBox="0 0 744 703"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute -top-36 -left-44 z-0 opacity-75"
  >
    <g opacity="0.75" filter="url(#filter0_f_5068_37146)">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M440.08 161.025C503.747 179.857 562.935 202.625 609.136 244.703C661.885 292.745 723.692 348.146 713.57 410.108C703.506 471.714 619.087 493.814 562.222 531.882C500.333 573.314 446.471 607.163 364.733 598.153C282.264 589.063 241.18 553.847 200.006 491.956C199.714 443.825 211.541 387.73 211.235 337.302C209.626 264.967 225.137 242.329 254.644 184.609C322.792 143.506 356.787 136.387 440.08 161.025Z"
        fill="#2E93AB"
      />
    </g>
    <defs>
      <filter
        id="filter0_f_5068_37146"
        x="0"
        y="-53.1837"
        width="914.668"
        height="852.802"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          stdDeviation="100"
          result="effect1_foregroundBlur_5068_37146"
        />
      </filter>
    </defs>
  </svg>
);

interface TechnologiesPageClientProps {
  locale: string;
  dict: any;
}

export default function TechnologiesPageClient({
  locale,
  dict,
}: TechnologiesPageClientProps) {
  const isArabic = locale === "ar";

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-hidden bg-[#05142A]"
    >
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* HERO SECTION */}
      <main className="relative flex min-h-[600px] items-center overflow-hidden bg-[#030014] pt-20 pb-20">
        {/* Background Image: Visible on Large screens only for better mobile performance */}
        {/* `end-0` automatically handles Left/Right based on direction */}
        <div className="absolute inset-y-0 end-0 hidden w-full md:block md:w-2/3 lg:w-1/2">
          {/* scale-x-[-1] flips the image. In RTL we might not want to flip it again, or we do. 
              Usually visuals stay the same. If you want the woman to face the text in RTL, remove scale. 
              Here I assume we keep the visual symmetry. */}
          <div className="h-full w-full scale-x-[-1] bg-[url('/images/services/technologies/header-bg.jpg')] bg-cover bg-center bg-no-repeat" />
        </div>

        {/* Gradient Overlay: 
            LTR: to-r (Left to Right) 
            RTL: to-l (Right to Left) -> managed by `rtl:` modifier */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030014] via-[#030014]/90 to-transparent rtl:bg-gradient-to-l" />

        <div className="relative z-10 px-4 lg:px-20">
          <div className="max-w-[920px] space-y-6">
            <h2 className="font-oxanium text-4xl leading-tight font-semibold text-white capitalize md:text-5xl lg:text-6xl">
              {isArabic
                ? "حول رؤيتك إلى واقع مع ابتكارات الجيل القادم"
                : "Turn Your Vision into Reality with NextGeneration Innovation"}
            </h2>

            <p className="max-w-[833px] text-lg font-medium text-gray-300 md:text-xl">
              {isArabic
                ? "في نوفا جيتس، نتخصص في إنشاء حلول الذكاء الاصطناعي والواقع المعزز والواقع الافتراضي المصممة خصيصًا لأهدافك الفريدة. من المفهوم إلى الإطلاق، يحول فريقنا الأفكار إلى تقنيات قوية ومستقبلية تميزك في مجال عملك."
                : "At Novagates, we specialize in creating custom-built AI, AR, and VR solutions tailored to your unique goals. From concept to launch, our team transforms ideas into powerful, future-proof technologies that set you apart in your industry."}
            </p>

            <div className="pt-2">
              <GradientButton variant="gradient2">
                {isArabic ? "تواصل معنا" : "Contact Us"}
              </GradientButton>
            </div>
          </div>
        </div>
      </main>

      {/* CORE TECH SECTION */}
      <section className="container mx-auto my-20 px-4 lg:px-20">
        <h2 className="font-oxanium mb-14 text-center text-3xl font-semibold md:text-4xl">
          {isArabic
            ? "مجالات التكنولوجيا الأساسية لدينا"
            : "Our Core Technology Areas"}
        </h2>

        {/* Responsive Grid: Flex Column on Mobile, Row on Desktop */}
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-24">
          {/* AI CARD */}
          <div className="relative flex-1">
            <div className="relative z-10 min-h-[269px] w-full rounded-tl-[16px] rounded-bl-[16px] bg-[url('/images/services/technologies/technology1.png')] bg-cover bg-center bg-no-repeat">
              <div className="absolute bottom-10 left-1/2 flex w-fit -translate-x-1/2 translate-y-1/2 items-center justify-center gap-3.5 rounded-[50px] bg-[#413DB5CC] px-8 py-2">
                <StarsIcon />
                <p className="font-oxanium text-3xl font-semibold">
                  {isArabic ? "الذكاء الاصطناعي" : "AI"}
                </p>
              </div>
            </div>
            <div className="relative z-10 mt-6 text-center">
              <h2 className="font-oxanium text-2xl font-semibold">
                {isArabic ? "الذكاء الاصطناعي" : "Artificial Intelligence"}
              </h2>
              <p className="text-sm leading-relaxed font-medium">
                {isArabic
                  ? "نبني أنظمة ذكاء اصطناعي تفكر وتتعلم وتتكي، مما يدفع القرارات الذكية والتخصيص والأتمتة."
                  : "We build AI systems that think, learn, and adapt driving smarter decisions, personalization, and automation."}
              </p>
            </div>
            {/* Hide large SVG bulbs on mobile to prevent overflow issues, show on LG */}
            <div className="hidden lg:block">
              <AIBulb />
            </div>
          </div>

          {/* AR CARD */}
          <div className="relative flex-1">
            <div className="relative z-10 min-h-[269px] w-full bg-[url('/images/services/technologies/technology2.png')] bg-cover bg-center bg-no-repeat">
              <div className="absolute bottom-10 left-1/2 flex w-fit -translate-x-1/2 translate-y-1/2 items-center justify-center gap-3.5 rounded-[50px] bg-[#BF32ACCC] px-8 py-2">
                <StarsIcon />
                <p className="font-oxanium text-3xl font-semibold">
                  {isArabic ? "الواقع المعزز" : "AR"}
                </p>
              </div>
            </div>
            <div className="relative z-10 mt-6 text-center">
              <h2 className="font-oxanium text-2xl font-semibold">
                {isArabic ? "الواقع المعزز" : "Augmented Reality"}
              </h2>
              <p className="text-sm leading-relaxed font-medium">
                {isArabic
                  ? "نبتكر تجارب واقع معزز تدمج بين الحياة الرقمية والواقعية لتعزيز التفاعل واتخاذ قرارات أذكى."
                  : "We create AR experiences that merge digital and real life boosting engagement and smarter decisions."}
              </p>
            </div>
            <div className="hidden lg:block">
              <ARBulb />
            </div>
          </div>

          {/* VR CARD */}
          <div className="relative flex-1">
            <div className="relative z-10 min-h-[269px] w-full rounded-tr-[16px] rounded-br-[16px] bg-[url('/images/services/technologies/technology3.png')] bg-cover bg-center bg-no-repeat">
              <div className="absolute bottom-10 left-1/2 flex w-fit -translate-x-1/2 translate-y-1/2 items-center justify-center gap-3.5 rounded-[50px] bg-[#2E93ABCC] px-8 py-2">
                <StarsIcon />
                <p className="font-oxanium text-3xl font-semibold">
                  {isArabic ? "الواقع الافتراضي" : "VR"}
                </p>
              </div>
            </div>
            <div className="relative z-10 mt-6 text-center">
              <h2 className="font-oxanium text-2xl font-semibold">
                {isArabic ? "الواقع الافتراضي" : "Virtual Reality"}
              </h2>
              <p className="text-sm leading-relaxed font-medium">
                {isArabic
                  ? "نصمم عوالم واقع افتراضي غامرة تنقل المستخدمين إلى حقائق جديدة للتدريب والتعلم والترفيه."
                  : "We craft immersive VR worlds that transport users into new realities for training, learning and entertainment."}
              </p>
            </div>
            <div className="hidden lg:block">
              <VRBulb />
            </div>
          </div>
        </div>
      </section>

      {/* TECH IMAGES - Responsive RTL switching */}
      <img
        className="block w-full rtl:hidden"
        src="/images/services/technologies/tech.png"
        alt="tech"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/technologies/tech-ar.jpg"
        alt="tech"
      />

      <IndustriesSection locale={locale} />

      <img
        className="block w-full rtl:hidden"
        src="/images/services/technologies/tech2.png"
        alt="techs2"
      />
      <img
        className="hidden w-full rtl:block"
        src="/images/services/technologies/tech2-ar.jpg"
        alt="techs2"
      />

      {/* CTA SECTION */}
      <section className="mx-4 my-8 rounded-[12px] border-[0.5px] border-[#FFFFFF66] bg-[#0d1b31] p-6 lg:mx-28 lg:my-16 lg:p-16">
        <div className="mx-auto space-y-8 text-center">
          <div className="space-y-5">
            <h2 className="font-oxanium text-2xl font-semibold md:text-4xl">
              {isArabic
                ? "لننبني المستقبل معاً"
                : "Let’s Build the Future Together"}
            </h2>
            <p className="mx-auto max-w-[840px] text-base text-[#FFE7E7] md:text-xl">
              {isArabic
                ? "تواصل مع فريقنا اليوم لمناقشة مشروعك في مجال الذكاء الاصطناعي أو الواقع المعزز أو الافتراضي."
                : "Get in touch with our team today to discuss your AI, AR, or VR project."}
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
