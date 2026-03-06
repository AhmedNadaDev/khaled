import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import type { StepProps } from "../sign-up-form";
import { cn } from "@/lib/utils";
import {
  getAllCountries,
  getCountryCode,
  getCallingCode,
} from "@/lib/country-utils";
import { useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const VerificationStep = ({
  formData,
  setFormData,
  classes,
  subStep,
  otp,
  handleOtpChange,
  handleOtpKeyDown,
  otpRefs,
  locale,
}: StepProps & {
  subStep: string;
  otp: string[];
  handleOtpChange: any;
  handleOtpKeyDown: any;
  otpRefs: any;
  locale: string;
}) => {
  const countries = useMemo(() => getAllCountries(), []);
  const phoneCountryCode = getCountryCode(
    formData.phoneCountry || formData.location,
  );
  const phoneCallingCode = getCallingCode(phoneCountryCode);

  return (
    <div className="space-y-6">
      {subStep === "request" ? (
        <>
          <div className="mb-8 flex items-center justify-center gap-8 px-8 [@media(min-width:750px)]:justify-between">
            {["email", "whatsapp", "phone"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, verificationMethod: tab })
                }
                className="font-oxanium relative cursor-pointer px-2 py-2 text-lg capitalize transition-all duration-300 sm:px-16"
              >
                <span className="relative z-10 text-white">{tab}</span>
                {formData.verificationMethod === tab && (
                  <>
                    <div
                      className="absolute right-0 -bottom-2 left-0 h-[1px]"
                      style={{
                        background:
                          "linear-gradient(89.87deg, #62B5D1 -129.98%, #7CF79D -13.57%, #F7EC6F 111.96%, #D35107 246.62%, #A44C58 344.76%)",
                      }}
                    />
                    <div
                      className="absolute right-5 -bottom-0 left-5 h-[50px]"
                      style={{
                        background:
                          "linear-gradient(89.87deg, #62B5D1 -129.98%, #7CF79D -13.57%, #F7EC6F 111.96%, #D35107 246.62%, #A44C58 344.76%)",
                        filter: "blur(45px)",
                      }}
                    />
                  </>
                )}
              </button>
            ))}
          </div>
          <div className={classes.outer}>
            <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
              {formData.verificationMethod === "email" ? "Email" : "Phone"}
            </Label>
            <div className={classes.inner}>
              {formData.verificationMethod !== "email" ? (
                <Select
                  value={formData.phoneCountry || formData.location}
                  onValueChange={(v) =>
                    setFormData({ ...formData, phoneCountry: v })
                  }
                >
                  <SelectTrigger
                    className={`h-auto w-auto border-0 ${locale === "ar" ? "border-l p-3 pl-3 md:ml-3" : "border-r p-0 md:mr-3 md:pr-4"} border-white/10 bg-transparent focus:ring-0`}
                  >
                    <SelectValue>
                      <div className="flex items-center space-x-2">
                        <ReactCountryFlag
                          countryCode={phoneCountryCode}
                          svg
                          style={{ width: "1.5em", height: "1.5em" }}
                        />
                        <span className="mx-1 text-sm font-medium text-white">
                          {phoneCallingCode}
                        </span>
                      </div>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="bg-nova-dark max-h-[300px] border-white/10 text-white">
                    {countries.map((country) => (
                      <SelectItem key={country.code} value={country.name}>
                        <div className="flex items-center gap-2">
                          <ReactCountryFlag
                            countryCode={country.code}
                            svg
                            style={{ width: "1em", height: "1em" }}
                          />
                          <span className="text-sm">
                            {getCallingCode(country.code)}
                          </span>
                          <span className="text-xs text-white/60">
                            {country.name}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Mail className="mr-3 h-4 w-4 text-white/60" />
              )}
              <Input
                type={formData.verificationMethod === "email" ? "email" : "tel"}
                className={classes.input}
                value={
                  formData.verificationMethod === "email"
                    ? formData.email
                    : formData.phone
                }
                onChange={(e) => {
                  const key =
                    formData.verificationMethod === "email" ? "email" : "phone";
                  setFormData({ ...formData, [key]: e.target.value });
                }}
                placeholder={
                  formData.verificationMethod === "email"
                    ? "example@novagates.com"
                    : "5555 5555"
                }
              />
            </div>
          </div>
          <p className="max-w-2xl text-base text-[#667085]">
            We'll send a verification code to this email or phone number if it
            matches an existing Your Novagates account....
          </p>
        </>
      ) : (
        <div className="space-y-8">
          <div className="animate-fade-in w-full rounded-lg border border-[#4AFF35] bg-[#385235] px-[51px] py-[20px] text-center text-sm text-[#4AFF35]">
            <p>
              A verification code has been sent to your{" "}
              {formData.verificationMethod}
            </p>
          </div>
          <div className="-mx-3 grid grid-cols-6 justify-between justify-items-center gap-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (otpRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value, index)}
                onKeyDown={(e) => handleOtpKeyDown(e, index)}
                className="h-18 max-w-full rounded-md border border-white/10 bg-white/5 text-center text-2xl font-bold text-white focus:border-[#4AFF35] focus:outline-none sm:max-w-20 [@media(min-width:450px)]:h-[100px]"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
