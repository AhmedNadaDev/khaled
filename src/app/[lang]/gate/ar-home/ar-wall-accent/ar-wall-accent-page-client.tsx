"use client";

import AROverview from "@/components/templates/ar-overview";
import ArGateNewHero from "@/components/templates/ar-gate-new-hero";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ArWallAccentPageClientProps {
  dict: any;
  locale: string;
}

const ArWallAccentPageClient = ({
  dict,
  locale,
}: ArWallAccentPageClientProps) => {
  const isRTL = locale === "ar";
  const suiteText = isRTL ? "جناح" : "Suite";
  const suiteName = "AR Wall Accent";
  const title = "Visualize wall accents in your space with AR";
  const description =
    "Try wall accents, art pieces, and decorative elements on your walls using AR technology. See how they look before buying.";
  const image = "/images/gate/ar-home/ar-wall-accent.png";

  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#0D0306] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="absolute inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <ArGateNewHero
        suiteName={suiteName}
        suiteText={suiteText}
        title={title}
        description={description}
        image={image}
        dict={dict}
        isRTL={isRTL}
      />
      <AROverview
        title="Overview Of The AR Wall Accent"
        whatIsTitle="What Is AR Wall Accent?"
        whatIsContent="AR Wall Accent is an innovative augmented reality feature that enables customers to virtually place wall decorations, artwork, mirrors, and accent pieces on their walls. Using their smartphone or tablet, shoppers can instantly see how different wall accents complement their space, match their color scheme, and fit their aesthetic preferences."
        whyMatterTitle="Why Does It Matter?"
        whyMatterContent="Choosing the right wall accent can be challenging without seeing it in your actual space. AR Wall Accent eliminates guesswork by showing exactly how items will look on your walls, helping customers make confident purchasing decisions. This reduces returns, enhances satisfaction, and creates a more engaging shopping experience that combines digital convenience with visualization accuracy."
      />
      <TechFeatures
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
        title="FEATURES"
        customTitleBackground="linear-gradient(90deg, #140408 0%, #8C2041 51.38%, #140408 100%)"
      />
      <TechBenefits
        showphoto={true}
        customTitleBackground="linear-gradient(90deg, #140408 0%, #8C2041 51.38%, #140408 100%)"
        image="/images/gate/ar-home/wall-accent-benefits.png"
        dict={dict}
        locale={locale}
      />
      <TechCTA techName="AR Wall Accent" dict={dict} locale={locale} />
      <TechLaunchSection
        title={
          isRTL
            ? "هل أنت مستعد لإطلاق بوابة الفضاء AR؟"
            : "Are You Ready To Launch AR Space Gate?"
        }
        dict={dict}
        locale={locale}
        accentColor="#C2406B"
        customBg="#0d0306"
      />{" "}
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ArWallAccentPageClient;
