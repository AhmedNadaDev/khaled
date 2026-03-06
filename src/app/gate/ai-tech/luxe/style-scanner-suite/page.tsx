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
      key: "style-scanning",
      title: "Style Scanning VTO",
      subtitle: "Perfect Style Detection",
      description:
        "Let users scan and analyze their style preferences and get personalized recommendations in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/gate/ai-tech/luxe/style-scanner-suite",
    },
    {
      key: "fashion-analysis",
      title: "Fashion Analysis VTO",
      description: "Analyze. Scan. Perfect style.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/gate/ai-tech/luxe/style-scanner-suite",
    },
    {
      key: "trend-detection",
      title: "Trend Detection VTO",
      description: "Detect. Identify. Perfect trends.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/gate/ai-tech/luxe/style-scanner-suite",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="Style Scanner Suite"
        title="Everything Your Customers Need to Perfect Their Style Scanning"
        description="The Style Scanner Suite uses AI + AR to let customers scan their outfits, analyze fashion trends, and get personalized style recommendations in real time via camera or uploads, creating a clean, interactive fashion experience that boosts style confidence and trend awareness."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Scanning. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, scan, and love every style trend and fashion aspect, no analysis needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
