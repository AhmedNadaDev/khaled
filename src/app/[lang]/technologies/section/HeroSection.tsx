import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";
import GradientButton from "@/components/button/gradient-button";

export default function HeroSection({
  imageUrl,
  subTitle,
  title,
  tryDemoUrl,
  viewTechnologyUrl,
  tryDemo,
  viewTechnology,
  locale,
}: {
  imageUrl?: string;
  title: string;
  subTitle: string;
  viewTechnologyUrl: string;
  tryDemoUrl: string;
  viewTechnology: string;
  tryDemo: string;
  locale: string;
}) {
  const isRTL = locale == "ar";
  return (
    <section className="flex flex-col items-center justify-center">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="mx-auto h-[507px] w-full object-cover"
        />
      ) : (
        <div className="h-[507px] w-full bg-gray-300" />
      )}
      <div
        className={cn(
          `mx-4 flex max-w-7xl flex-col justify-between gap-6 pt-[33px] pb-[47px] md:flex-row`,
        )}
      >
        <div className="flex w-full flex-col gap-8">
          <h3 className="font-oxanium text-2xl font-semibold text-white sm:text-4xl md:text-[44px]">
            {title}
          </h3>
          <div className="flex flex-row justify-center gap-2 sm:gap-3">
            <Link href={`/${locale}/technologies`}>
              <GradientButton variant="gradient1">
                {viewTechnology}
              </GradientButton>
            </Link>

            <Link href={`/${locale}/demo-store`}>
              <GradientButton variant="gradient2">{tryDemo}</GradientButton>
            </Link>
          </div>
        </div>
        <p
          className={cn(
            "font-montserrat h-fit w-full border-[#5D5D5D] text-sm leading-7 text-white/90 md:ps-6 md:text-lg",
            isRTL ? "md:border-r" : "md:border-l",
          )}
        >
          {subTitle}
        </p>
      </div>
    </section>
  );
}
