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
      key: "visualization",
      title: "Room Visualization VTO",
      subtitle: "Perfect Interior Design",
      description:
        "Let users see how furniture and decor look in their actual space in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/gate/ar-home/ar-interior-suite",
    },
    {
      key: "color",
      title: "Color Coordination VTO",
      description: "Test. Coordinate. Perfect colors.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/gate/ar-home/ar-interior-suite",
    },
    {
      key: "measurements",
      title: "Precise Measurements VTO",
      description: "Measure. Plan. Perfect fit.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/gate/ar-home/ar-interior-suite",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="AR Interior"
        title="Everything Your Customers Need to Perfect Their Interior Design"
        description="The AR Interior Suite uses AI + AR to let customers visualize furniture, decor, and colors in their actual space in real time via camera or uploads, creating a clean, interactive shopping experience that boosts sales and trust."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Interior. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, try, and love every design and style, no testers needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
