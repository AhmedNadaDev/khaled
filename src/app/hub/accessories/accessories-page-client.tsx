"use client";

import HubSuites, { SuiteConfigMap } from "@/components/templates/hub-suites"; // Import the Type if you exported it

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";

const ACCESSORIES_CONFIG: SuiteConfigMap = {
  1: {
    image: "/images/hub/head.png",
    path: "/hub/accessories/head-accessories-suite",
  },
  2: {
    image: "/images/hub/neck.png",
    path: "/hub/accessories/neck-accessories-suite",
  },
  3: {
    image: "/images/hub/2.png",
    path: "/hub/accessories/hand-accessories-suite",
  },
  4: {
    image: "/images/hub/face.png",
    path: "/hub/accessories/face-accessories-suite",
  },
};

interface AccessoriesPageClientProps {
  dict: any; // Simplified for brevity as per your example
  locale: string;
}

const AccessoriesPageClient = ({
  dict,
  locale,
}: AccessoriesPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark relative min-h-screen text-white`}>
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} />
      </div>

      <HubHero
        hubImgPath="/images/accessories-hub.gif"
        hubName={dict.accessoriesHub.hubName}
        title={dict.accessoriesHub.title}
        subtitle={dict.accessoriesHub.subtitle}
        dict={dict}
        locale={locale}
      />

      <HubWhatIsMakeup
        dict={{
          ...dict,
          makeupHub: dict.accessoriesHub,
        }}
        locale={locale}
      />

      <HubSuites
        data={dict.hubSuitesAccessories}
        locale={locale}
        showCTA={false}
        suiteConfig={ACCESSORIES_CONFIG}
      />

      <MakeupKeyFeatures
        dict={{
          ...dict,
          makeupHub: dict.accessoriesHub,
        }}
        locale={locale}
        mainImages={{
          center: "/images/hub/accessory-center.png",
          left: "/images/hub/accessory-left.png",
          right: "/images/hub/accessory-right.png",
        }}
      />

      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        imageSrc="/images/hub/5.png"
      />

      <HubStatistic dict={dict} locale={locale} />

      <TechLaunchSection dict={dict} locale={locale} />

      <Footer dict={dict} />
    </div>
  );
};

export default AccessoriesPageClient;
