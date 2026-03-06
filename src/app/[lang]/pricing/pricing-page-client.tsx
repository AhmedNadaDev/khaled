"use client";

import { DEFAULT_PRICING_DATA, PRICING_CONFIG } from "@/data/pricing-data";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import Image from "next/image";
import NovaGatesNavbar from "@/components/nav/navbar";
import { PricingCard } from "@/components/PricingCard";
import { PricingTable } from "@/components/PricingTable";
import { ServicesSection } from "@/components/ServiceSection";
import { ToolsSection } from "@/components/ToolsSection";
import lightRays from "@/../public/images/pricing-bg.png";

interface PricingPageClientProps {
  dict: any;
  locale: string;
}

type BillingCycle = "monthly" | "yearly";

export default function PricingPageClient({
  dict,
  locale,
}: PricingPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams?.get("type");

  const data = useMemo(() => {
    if (typeParam && PRICING_CONFIG[typeParam]) {
      return PRICING_CONFIG[typeParam];
    }
    return DEFAULT_PRICING_DATA;
  }, [typeParam, dict]);

  const [selectedOption, setSelectedOption] = useState<BillingCycle>("monthly");

  const handleSelect = (option: BillingCycle) => {
    setSelectedOption(option);
  };

  const currentPrices = data?.pricing?.[selectedOption] || {
    basic: "0",
    pro: "0",
  };

  const isRTL = locale === "ar";

  // Translations for static UI elements
  const t = dict?.pricing || {};
  const monthlyLabel = t.monthly || "Monthly";
  const yearlyLabel = t.yearly || "Yearly";
  const getStartedLabel = t.getStarted || "Get Started";
  const contactUsLabel = t.contactUs || "Contact Us";
  const freeTrialLabel = t.freeTrial || "14 Days Free Trial";
  const byRequestLabel = t.byRequest || "By Request";
  const currencySymbol = t.currency || "$";

  const priceSuffix =
    selectedOption === "monthly"
      ? t.pricingCard?.duration?.perMonth || (isRTL ? "شهر" : "month")
      : t.pricingCard?.duration?.perYear || (isRTL ? "سنة" : "year");

  // Plan titles
  const basicPlanTitle = t.plans?.basic?.title || "Basic";
  const proPlanTitle = t.plans?.pro?.title || "Pro";
  const enterprisePlanTitle = t.plans?.enterprise?.title || "Enterprise";

  // Translated Plan Names for Table
  const planNames = [basicPlanTitle, proPlanTitle, enterprisePlanTitle];

  return (
    <div
      className={`min-h-screen bg-[#0C111D] text-[#c7d3d8] ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <NovaGatesNavbar dict={dict} locale={locale} />
      <div className="bg-nova-dark space-y-8 px-5 py-7 lg:px-20">
        {/* Hero Section */}
        <section className="lg:bg-gate-plans relative flex justify-center lg:overflow-clip lg:bg-[left_50%] lg:bg-no-repeat">
          <Image
            src={lightRays}
            alt="lightRays"
            className="absolute right-0 bottom-[10%] z-0 hidden lg:block"
            style={{
              maskImage:
                "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 40%, transparent 80%)",
            }}
          />
          <div className="relative z-10 flex w-full flex-col items-center space-y-3">
            <div className="shadow-suite-outer relative flex h-[31px] w-[110px] items-center justify-center overflow-hidden rounded-3xl bg-white/10">
              <div className="shadow-suite-inner absolute flex h-[21px] w-[76px] items-center justify-center rounded-[30px] bg-[#0C111D]">
                <span className="font-montserrat bg-gradient-suite bg-clip-text text-center text-xs leading-normal font-semibold text-transparent">
                  {data?.badgeText}
                </span>
              </div>
            </div>
            <h1 className="font-oxanium text-3xl font-semibold lg:text-5xl">
              {data?.title}
            </h1>
            <p className="text-center text-xs lg:text-sm">{data?.subtitle}</p>

            {/* Toggle Switch */}
            <div className="shadow-suite-inner mt-14 flex min-h-[40px] min-w-[220px] items-center rounded-[6px] bg-[#0C111D] p-2 text-base font-semibold text-white shadow">
              <button
                onClick={() => handleSelect("monthly")}
                className={`flex h-full flex-1 cursor-pointer items-center justify-center rounded-[6px] transition-all duration-200 ease-in-out ${
                  selectedOption === "monthly"
                    ? "shadow-suite-outer bg-white/10"
                    : "hover:bg-white/[0.03]"
                } `}
              >
                <span
                  className={` ${
                    selectedOption === "monthly"
                      ? "bg-gradient-suite bg-clip-text px-3 py-2 text-transparent"
                      : "text-white/70"
                  } `}
                >
                  {monthlyLabel}
                </span>
              </button>

              <button
                onClick={() => handleSelect("yearly")}
                className={`flex h-full flex-1 cursor-pointer items-center justify-center rounded-[6px] transition-all duration-200 ease-in-out ${
                  selectedOption === "yearly"
                    ? "shadow-suite-outer bg-white/10"
                    : "hover:bg-white/[0.03]"
                } `}
              >
                <span
                  className={` ${
                    selectedOption === "yearly"
                      ? "bg-gradient-suite bg-clip-text px-3 py-2 text-transparent"
                      : "text-white/70"
                  } `}
                >
                  {yearlyLabel}
                </span>
              </button>
            </div>

            {/* Pricing Cards */}
            <div className="flex w-full flex-wrap justify-end gap-8 py-16">
              <PricingCard
                planName={basicPlanTitle}
                price={currentPrices.basic}
                pricePer={priceSuffix}
                buttonText={getStartedLabel}
                onGetStarted={(mode) => router.push(`/auth?mode=${mode}`)}
                trialText={freeTrialLabel}
                currency={currencySymbol}
              />
              <PricingCard
                planName={proPlanTitle}
                price={currentPrices.pro}
                pricePer={priceSuffix}
                buttonText={getStartedLabel}
                onGetStarted={(mode) => router.push(`/auth?mode=${mode}`)}
                trialText={freeTrialLabel}
                currency={currencySymbol}
              />
              <PricingCard
                planName={enterprisePlanTitle}
                buttonText={contactUsLabel}
                showTrial
                isEnterprise={true}
                priceDescription={byRequestLabel}
                trialText={freeTrialLabel}
                onGetStarted={() => router.push("/contact")}
                currency={currencySymbol}
              />
            </div>
          </div>
        </section>

        {/* Features Table */}
        <PricingTable
          title={data?.tableData?.title}
          planNames={planNames}
          sections={data?.tableData?.sections}
        />

        {/* Tools & Services Section */}
        <section>
          <ToolsSection
            title={data?.toolsData?.title}
            subtitle={data?.toolsData?.subtitle}
            tools={data?.toolsData?.items}
          />
        </section>
        <section>
          <ServicesSection
            title={data?.servicesData?.title}
            subtitle={data?.servicesData?.subtitle}
            services={data?.servicesData?.items}
            contactUsText={contactUsLabel}
          />
        </section>
      </div>
    </div>
  );
}
