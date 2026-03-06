"use client";

import AROverview from "@/components/templates/ar-overview";
import ArGateNewHero from "@/components/templates/ar-gate-new-hero";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ArFurniturePageClientProps {
  dict: any;
  locale: string;
}

const ArFurniturePageClient = ({
  dict,
  locale,
}: ArFurniturePageClientProps) => {
  const isRTL = locale === "ar";
  const suiteText = isRTL ? "جناح" : "Suite";
  const suiteName = "AR Furniture";
  const title = "Try furniture in your space before you buy";
  const description =
    "Experience furniture placement in your home with AR. See how it looks and fits in your space before making a purchase.";
  const image = "/images/gate/ar-home/ar-furniture.png";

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
        title="Overview Of The AR Furniture"
        whatIsTitle="What Is AR Furniture?"
        whatIsContent="AR Furniture is an advanced augmented reality solution that allows shoppers to place virtual furniture pieces in their own rooms using their phone or tablet. From sofas to tables, customers can see how each item fits, matches their style, and complements their space, before making a purchase."
        whyMatterTitle="Why Does It Matter?"
        whyMatterContent="AR Furniture transforms the online shopping experience by eliminating uncertainty. Customers can visualize products in their actual space, reducing returns and increasing purchase confidence. This technology bridges the gap between online convenience and in-store experience, leading to higher customer satisfaction and conversion rates."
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
        image="/images/gate/ar-home/ar-benefits-home.png"
        dict={dict}
        locale={locale}
      />
      <TechCTA techName="AR Furniture" dict={dict} locale={locale} />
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
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ArFurniturePageClient;
