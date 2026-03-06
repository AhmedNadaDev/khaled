"use client";

import AiGateHeroSection from "../../../sections/AiGateHeroSection";
import AiTechHubStatistic from "@/components/templates/ai-tech-hub-statistic";
import DynamicHero from "../../../sections/DynamicHero";
import FaceHubSuites from "@/components/templates/face-hub-suites";
import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface FaceHubClientProps {
  dict: any;
  routeLocale: string;
  isRTL: boolean;
}

export default function FaceHubClient({
  dict,
  routeLocale,
  isRTL,
}: FaceHubClientProps) {
  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#000d0d] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={routeLocale as any} />
      </div>

      <DynamicHero
        title={
          isRTL
            ? "حوّل الإلهام البصري إلى مشتريات فورية"
            : "The Smart Gateway to Personalized Beauty Experiences"
        }
        description={
          isRTL
            ? "حل شامل لعرض إطلالات الجمال الكاملة. مدعوم بالذكاء الاصطناعي والواقع المعزز، يحول طريقة اكتشاف العملاء وتجربتهم وتسوقهم للأنماط المنسقة عبر المكياج والإكسسوارات والعطور."
            : "A central suite of AI-powered technologies designed to analyze, understand, and respond to each user's unique facial features and personal style"
        }
        imageUrl="/images/gate/ai-tech/face-hub/img.png"
        gateName={isRTL ? "وجه" : "Face"}
        gateType={isRTL ? "مركز" : "Hub"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
       hubName={"Face"}
      />

      <div className="boxed-section my-8 flex flex-col-reverse items-center gap-10 sm:gap-16 justify-self-center lg:flex-row">
        <div className="flex-1 space-y-6">
          <div className="rounded-xl bg-transparent p-4">
            <div className="space-y-6">
              <h2 className="font-oxanium text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                {routeLocale === "en" ? (
                  "What is Face Hub ?"
                ) : (
                  <>
                    ما هي بوابة تقنية{" "}
                    <span className="text-[#FF3EE7]">الأوجه</span>
                  </>
                )}
              </h2>
              <div className="h-px w-full bg-white/20"></div>
              <p className="font-montserrat text-sm sm:text-lg leading-relaxed font-medium text-[#FAFAFAB2]">
                Face hub is a central AI-powered suite that brings together
                advanced face analysis and personalization technologies. It
                reads and interprets each user’s facial features and personal
                style to deliver tailored recommendations across makeup,
                accessories, perfumes and full looks. Face Hub creates
                hyper-personalized experiences that boost engagement, increase
                conversions, and reduce returns.
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-black">
            <img
              src="/images/gate/ai-tech/face-hub/banner1.png"
              alt="Ai Tech Gate Demo"
              className="max-h-[300px] w-full object-cover"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%)",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </div>

      <FaceHubSuites
        data={
          isRTL
            ? {
                title: "اكتشف باقة Face Hub المتكاملة",
                description:
                  "صُممت لتعزيز التفاعل، والتحويل، والرضا من خلال التعرف الدقيق على ملامح الوجه",
                buttons: {
                  explore: "اكتشف",
                },
                suites: [
                  {
                    id: 1,
                    title: "جناح محلل الوجه (Face Analyzer)",
                    description: [
                      "يوصي بمنتجات المكياج المصممة خصيصاً لشكل الوجه وملامحه",
                      "يقترح الإكسسوارات المناسبة لهيكل الوجه الفريد لكل مستخدم",
                      "يقترح إطلالات تصفيف كاملة تعكس ملامح وجه المستخدم",
                      "يطابق العطور مع إيماءات الوجه لتجربة عطرية مخصصة بالكامل",
                    ],
                  },
                  {
                    id: 2,
                    title: "جناح مكتشف الشخصية (Personality Finder)",
                    description: [
                      "يقترح منتجات المكياج بناءً على سمات شخصية المستخدم",
                      "يطابق المستخدمين مع أنماط الإكسسوارات التي تتماشى مع شخصيتهم",
                      "يوصي بالعطور التي تتناغم مع شخصية كل مستخدم",
                      "يقترح إطلالات كاملة تجسد وتعبر عن شخصية المستخدم",
                    ],
                  },
                ],
              }
            : {
                title: "Discover the Complete Face Hub",
                description:
                  "Built to elevate engagement, conversion, and satisfaction through precision face-based recognition",
                buttons: {
                  explore: "Explore",
                },
                suites: [
                  {
                    id: 1,
                    title: "Face Analyzer Suite",
                    description: [
                      "Recommends makeup products tailored to face shape and features",
                      "Suggests accessories for each user's unique facial structure.",
                      "Suggests complete styling looks that reflect the user's facial features",
                      "Matches perfumes to facial cues for a fully personalized scent experience",
                    ],
                  },
                  {
                    id: 2,
                    title: "Personality Finder Suite",
                    description: [
                      "Suggests make-up products based on the user's personality traits",
                      "Matches users with accessory styles aligned with their personality",
                      "Recommends perfumes that resonate with each user's personality.",
                      "Suggests complete looks that embody and express the user's personality",
                    ],
                  },
                ],
              }
        }
        suiteConfig={{
          1: {
            image: "/images/gate/ai-tech/face-hub/1.png",
            path: "/gate/ai-tech/face/face-analyser-suite",
          },
          2: {
            image: "/images/gate/ai-tech/face-hub/2.png",
            path: "/gate/ai-tech/personality-finder-techs",
          },
        }}
        isRTL={isRTL}
      />

      <MakeupKeyFeatures
        backgroundBulbColor="#1DE4D0"
        bgColor="#0C111D"
        hubName="Face"
        title="Why Choose Face Hub For Your Platforms?"
        mainImages={{
          center: "/images/gate/ai-tech/face-hub/txt.png",
          right: "/images/gate/ai-tech/face-hub/ban4.png",
          left: "/images/gate/ai-tech/face-hub/ban3.png",
        }}
        items={[
          {
            title: "Product Matching",
            description:
              "Ensure customers are guided to the exact makeup shades, perfumes, accessories and looks that fit their facial features and personality.",
          },
          {
            title: "Cross-Selling Opportunities",
            description:
              "Face hub allows brands to upsell complete bundles (makeup + accessories + fragrance).",
          },
          {
            title: "Smarter Shopping Journeys",
            description:
              "Converts casual browsing into personalized try-on experiences.",
          },
          {
            title: "Multi-Language Support",
            description: "Adaptable for global audiences with flexible UX",
          },
        ]}
      />

      <HubBuildForMakeup
        locale={routeLocale}
        flipImg
        bgColor="#000d0d"
        accentColor="#1DE4D0"
        imageSrc="/images/gate/ai-tech/face-hub/img3.png"
        title="Who Is This Technology Built For?"
        cards={[
          {
            title: isRTL ? "بائعي الإكسسوارات" : "Accessory Retailers",
            description: isRTL
              ? "تنسيق الإكسسوارات مع بنية الوجه والأسلوب الخاص."
              : "Match accessories to facial structure & style.",
          },
          {
            title: isRTL ? "علامات التجميل التجارية" : "Beauty Brands",
            description: isRTL
              ? "اقتراحات مكياج مدعومة بالذكاء الاصطناعي ومصممة خصيصًا لكل وجه."
              : "AI-powered makeup suggestions tailored to each face.",
          },
          {
            title: isRTL ? "منصات التجارة الإلكترونية" : "E-commerce Platforms",
            description: isRTL
              ? "زيادة المبيعات من خلال المطابقة التفاعلية القائمة على الوجه."
              : "Drive sales with interactive face-based matching.",
          },
          {
            title: isRTL
              ? "خبراء المكياج والأناقة"
              : "Makeup Artists & Stylists",
            description: isRTL
              ? "احصل على رؤى فورية لاختيار وتنسيق دقيق."
              : "Get instant insights for precise styling & selection.",
          },
        ]}
      />

      <AiTechHubStatistic
        bgImgUrl="/images/statistics-bg.png"
        bgColor="#1DE4D0"
      />

      <TechLaunchSection
        accentColor="#1DE4D0"
        dict={defaultTechLaunchDict}
        locale="en"
        customBg="#000d0d"
      />

      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
