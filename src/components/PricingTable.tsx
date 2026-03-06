import CheckIcon from "@/../public/svgs/check.svg";
import CrossIcon from "@/../public/svgs/cross.svg";
import Image from "next/image";
import React from "react";

const renderCellContent = (value) => {
  if (typeof value === "boolean") {
    return (
      <div className="flex items-center justify-center">
        {value ? (
          <Image src={CheckIcon} alt="check-icon" width={24} height={24} />
        ) : (
          <Image src={CrossIcon} alt="cross-icon" width={24} height={24} />
        )}
      </div>
    );
  }
  return value;
};

/**
 * The pricing table component.
 * @param {object} props
 * @param {string} props.title - The main title, e.g., "Features & Inclusions".
 * @param {string[]} props.planNames - An array of plan names, e.g., ["Basic", "Pro", "Enterprise"].
 * @param {object[]} props.sections - An array of feature sections.
 * @param {string} props.sections[].title - The title of the section, e.g., "Overview".
 * @param {object[]} props.sections[].features - An array of features in that section.
 * @param {string} props.sections[].features[].name - The name of the feature, e.g., "Technologies".
 * @param {(string|number|boolean)[]} props.sections[].features[].values - An array of values for this feature, matching the order of planNames.
 */
export const PricingTable = ({ title, planNames, sections }) => {
  const colCount = 1 + planNames.length;

  return (
    // Main container from spec: bg-[#161B26], rounded-[20px]
    <div className="mx-auto w-full overflow-hidden overflow-x-auto rounded-[20px] bg-[#161B26] font-sans text-white">
      <table className="w-full border-collapse">
        <thead>
          {/* Header row from spec: border-b-0.5, padding, font sizes */}
          <tr className="border-b border-white/[0.5]">
            <th className="w-2/5 px-9 py-7 text-start text-lg font-bold lg:text-2xl">
              {title}
            </th>
            {planNames.map((planName) => (
              <th
                key={planName}
                className="w-1/5 px-9 py-7 text-center text-lg font-semibold whitespace-nowrap lg:text-2xl"
              >
                {planName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sections.map((section) => (
            <React.Fragment key={section.title}>
              <tr className="border-y-2 border-white/[0.5] bg-[#202B38]">
                <td colSpan={colCount} className="px-9 py-5">
                  <span className="bg-gradient-to-r from-[#4AFF35] via-[#08FED5] via-[#18FEAD] via-[#32FE6F] to-[#02FEE4] bg-clip-text text-lg font-bold text-transparent lg:text-2xl">
                    {section.title}
                  </span>
                </td>
              </tr>
              {/* Feature Rows */}
              {section.features.map((feature, idx) => (
                <tr key={feature.name} className="border-b border-white/[0.5]">
                  <td className="px-9 py-5 text-lg font-medium lg:text-2xl">
                    {feature.name}
                  </td>
                  {feature.values.map((value, vIdx) => (
                    <td
                      key={vIdx}
                      className="px-9 py-5 text-center text-base font-medium lg:text-lg"
                    >
                      {renderCellContent(value)}
                    </td>
                  ))}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};
