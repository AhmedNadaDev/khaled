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
      key: "coordination",
      title: "Makeup & Accessories VTO",
      subtitle: "Perfect Coordination",
      description: "Let users coordinate makeup with accessories in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/hub/makeup/mix-and-match-suite",
    },
    {
      key: "styling",
      title: "Style Matching VTO",
      description: "Match. Coordinate. Perfect style.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/hub/makeup/mix-and-match-suite",
    },
    {
      key: "occasions",
      title: "Occasion Styling VTO",
      description: "Style. Perfect. Every occasion.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/hub/makeup/mix-and-match-suite",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="Makeup & Accessories Mix-and-Match"
        title="Everything Your Customers Need to Perfect Their Makeup & Accessory Coordination"
        description="The Makeup & Accessories Mix-and-Match Suite uses AI + AR to let customers coordinate makeup with accessories in real time via camera or uploads, creating a clean, interactive shopping experience that boosts sales and trust."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Coordination. Zero Guesswork."
        description="AI, AR, VR, VR & VTO tools to explore, try, and love every combination and style, no testers needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
