import CheckIcon from "@/../public/svgs/check.svg";
import Image from "next/image";
import Link from "next/link";
import GradientButton from "@/components/button/gradient-button";

export const ServicesSection = ({
  title,
  subtitle,
  services,
  contactUsText,
}) => {
  return (
    <div className="font-montserrat mx-auto w-full rounded-[20px] bg-[#161B26] p-9">
      <div className="mb-[26px]">
        <span className="bg-gradient-to-r from-[#4AFF35] via-[#08FED5] via-[#18FEAD] via-[#32FE6F] to-[#02FEE4] bg-clip-text text-2xl leading-7 font-bold text-transparent lg:text-[32px]">
          {title}
        </span>
        <p className="mt-5 text-sm leading-6 font-medium text-[#E6E6E6] lg:text-base">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-[40px] gap-y-4 md:grid-cols-2">
        {services.map((service) => (
          <ServiceItem
            key={service.name}
            name={service.name}
            icon={service.icon || <Image src={CheckIcon} alt="check-icon" />}
          />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <div style={{ padding: "2px" }}>
          <Link href="/contact">
            <GradientButton variant="explore-tech" size="xl">
              <span className="block text-base leading-6 font-semibold text-white">
                {contactUsText || "Contact Us"}
              </span>
            </GradientButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

const ServiceItem = ({ icon, name }) => (
  <div className="flex min-h-[68px] items-center justify-center gap-4 rounded-[5px] border border-white/[0.5] bg-[#202B38] px-[26px] py-5">
    {icon}
    <span className="font-montserrat text-base leading-7 font-medium text-white lg:text-2xl">
      {name}
    </span>
  </div>
);
