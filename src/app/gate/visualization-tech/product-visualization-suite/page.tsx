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
      key: "product-visualization",
      title: "Product Visualization VTO",
      subtitle: "Perfect Product Display",
      description:
        "Let users visualize products in 3D and get interactive product experiences in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/gate/visualization-tech/product-visualization-suite",
    },
    {
      key: "3d-modeling",
      title: "3D Modeling VTO",
      description: "Model. Visualize. Perfect products.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/gate/visualization-tech/product-visualization-suite",
    },
    {
      key: "interactive-display",
      title: "Interactive Display VTO",
      description: "Display. Interact. Perfect experience.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/gate/visualization-tech/product-visualization-suite",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="Product Visualization Suite"
        title="Everything Your Customers Need to Perfect Their Product Visualization"
        description="The Product Visualization Suite uses AI + AR to let customers visualize products in 3D, interact with realistic models, and experience products in their environment in real time via camera or uploads, creating a clean, interactive shopping experience that boosts confidence and conversion."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Visualization. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, visualize, and love every product detail and feature, no physical samples needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
