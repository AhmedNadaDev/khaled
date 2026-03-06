"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function Page() {
  const slides: SuiteCarouselSlide[] = [
    {
      key: "skin-analysis",
      title: "Skin Analysis VTO",
      subtitle: "Perfect Skin Insight",
      description:
        "Let users analyze their skin condition and get personalized skincare recommendations in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/tech/skin-insight",
    },
    {
      key: "skin-health",
      title: "Skin Health VTO",
      description: "Analyze. Monitor. Perfect skin.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/tech/skin-insight",
    },
    {
      key: "skincare-recommendations",
      title: "Skincare Recommendations VTO",
      description: "Recommend. Customize. Perfect routine.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/tech/skin-insight",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="Skin Insight"
        title="Everything Your Customers Need to Perfect Their Skin Analysis"
        description="The Skin Insight Suite uses AI + AR to let customers analyze their skin condition, get personalized skincare recommendations, and track skin health in real time via camera or uploads, creating a clean, interactive skincare experience that boosts skin confidence and health awareness."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Analysis. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, analyze, and love every skin aspect and health indicator, no consultation needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
