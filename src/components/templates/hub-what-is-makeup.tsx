"use client";

interface HubWhatIsMakeupProps {
  dict?: {
    makeupHub?: {
      whatIsMakeup?: {
        title: string;
        description: string;
      };
    };
  };
  locale?: string;
  imageSrc?: string;
  title?: string;
  description?: string;
}

export default function HubWhatIsMakeup({
  dict,
  locale,
  imageSrc = "/images/image (4).png",
  title,
  description,
}: HubWhatIsMakeupProps) {
  const isRTL = locale === "ar";

  const fallbackData = {
    title: "What is Make-up Hub?",
    description:
      "Make-up Hub is an advanced Virtual Try-On technology that unites lips, eyes, and face products in a single platform. It allows customers to experiment with different looks in real time - testing lip shades, eye makeup, and face products - without physically applying them. This creates a fun, interactive, and highly personalized shopping experience that blends beauty with innovation.",
  };

  const dictData = dict?.makeupHub?.whatIsMakeup || fallbackData;

  const content = {
    title: title || dictData.title,
    description: description || dictData.description,
  };

  return (
    <section
      className={`relative overflow-hidden boxed-section py-16`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mx-auto grid items-center gap-3 sm:gap-[54px] lg:grid-cols-2 lg:gap-12">
        {/* Left Column - Image */}
        <div className={`relative flex items-center justify-center order-2 ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="relative h-full w-full sm:h-[360px] sm:w-[500px] md:h-[274px] md:w-[666px]">
            <div className="w-[50px] z-10 absolute left-0 top-0 bottom-0 bg-[linear-gradient(270deg,rgba(12,17,29,0)_0%,#0C111D_100%)]"></div>
            <div className="w-[50px] z-10 absolute right-0 top-0 bottom-0 bg-[linear-gradient(90deg,rgba(12,17,29,0)_0%,#0C111D_100%)]"></div>
            <img
              src={imageSrc}
              alt="Hub Technology Interface"
              className="h-full w-full rounded-lg object-contain mix-blend-lighten"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "/images/hub/3.png";
              }}
            />
          </div>
        </div>

        {/* Right Column - Text Content */}
        <div className={`space-y-4 text-center order-1 lg:space-y-6 ${isRTL ? 'lg:order-1 lg:text-right' : 'lg:order-2 lg:text-left'}`}>
          <h2 className="mb-3 sm:mb-4 font-oxanium text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            {content.title}
          </h2>

          <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent hidden sm:block"></div>

          <p className="text-[#E6E6E6B2] sm:text-nova-text-light font-montserrat mx-auto text-xs leading-relaxed font-medium sm:text-base lg:mx-0 lg:text-lg">
            {content.description}
          </p>
        </div>
      </div>
    </section>
  );
}
