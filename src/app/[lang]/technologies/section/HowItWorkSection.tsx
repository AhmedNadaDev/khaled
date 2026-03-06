import React from "react";
import TimelineVisual, { type TimelineStep } from "./TimelineVisual";

export default function HowItWorkSection({
  dict,
  content = [],
  title,
  contentDisplay,
  locale,
}: {
  dict: any;
  content?: { title: string; description: string }[];
  contentDisplay: TimelineStep[];
  title: string;
  locale: string;
}) {
  const isRTL = locale === "ar";
  return (
    <section className="bg-nova-dark px-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 py-20">
        <div className="flex w-full items-center gap-12 px-8">
          <div className="h-[1px] w-full bg-[#4F4F4F]" />
          <h3 className="font-oxanium text-2xl font-semibold text-nowrap text-white sm:text-4xl">
            {title}
          </h3>{" "}
          <div className="h-[1px] w-full bg-[#4F4F4F]" />
        </div>
        <div className={`flex flex-col gap-16 md:flex-row`}>
          <div className="flex max-w-[560px] flex-col gap-8">
            {content.map((item, index) => (
              <div key={`how-it-work-${index}`} className="flex flex-col gap-4">
                <h3 className="font-oxanium text-2xl font-semibold text-nowrap text-white">
                  {item.title}
                </h3>
                <p className="text-lg">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="relative flex-1">
          
            <TimelineVisual content={contentDisplay} />
          </div>
        </div>
      </div>
    </section>
  );
}
