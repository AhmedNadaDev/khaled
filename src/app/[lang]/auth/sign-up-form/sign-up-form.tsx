"use client";

import { Fragment, useEffect, useRef, useState } from "react";

import { BillingStep } from "./steps/billing-step";
import { BusinessDataStep } from "./steps/business-data-step";
import { Check } from "lucide-react";
import GradientButton from "@/components/button/gradient-button";
import Link from "next/link";
import { PasswordStep } from "./steps/password-step";
import { PersonalInfoStep } from "./steps/personal-info-step";
import { VerificationStep } from "./steps/verification-step";
import { cn } from "@/lib/utils";

export interface StepProps {
  formData: any;
  setFormData: (data: any) => void;
  classes: {
    outer: string;
    inner: string;
    input: string;
  };
}

export default function SignUpForm({ t, locale, setRegisterBgMode }: any) {
  const [step, setStep] = useState(0);
  const [verificationSubStep, setVerificationSubStep] = useState<
    "request" | "otp"
  >("request");
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    location: "Kuwait",
    phone: "",
    phoneCountry: "Kuwait",
    confirmPassword: "",
    companyName: "",
    companySize: "",
    businessType: "",
    ecommercePlatform: "",
    platformNotes: "",
    rememberMe: false,
    verificationMethod: "whatsapp",
    billingCycle: "annually",
    paymentMethod: "credit_card",
    cardNumber: "",
    billingCountry: "",
    agreedToTerms: false,
    agreedToPrivacy: false,
    agreedToLicense: false,
  });

  useEffect(() => {
    if (step === 3) {
      setRegisterBgMode(verificationSubStep === "request" ? "verify" : "otp");
    } else if (step === 4) {
      setRegisterBgMode("payment");
    } else {
      setRegisterBgMode("signup");
    }
  }, [step, verificationSubStep, setRegisterBgMode]);

  const handleNext = () => {
    if (step === 3 && verificationSubStep === "request") {
      setVerificationSubStep("otp");
      return;
    }
    if (isStepValid(step)) setStep((prev) => prev + 1);
  };

  const handleOtpChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      otpRefs.current[index - 1]?.focus();
  };

  const isStepValid = (s: number) => {
    return true;
  };

  const classes = {
    outer:
      "rounded-lg border border-white/10 bg-white/10 py-2 px-3 backdrop-blur-sm",
    inner:
      "relative flex h-12 items-center rounded-lg border border-white/20 px-3 transition-all focus-within:border-white/40",
    input:
      "h-full w-full border-0 bg-transparent p-0 text-white outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none",
  };

  return (
    <div className="animate-fade-in-up">
      <p className="font-oxanium mb-8 text-center text-2xl font-semibold text-white capitalize md:text-3xl">
        {step === 0 ? (
          <>
            Already Have an account?{" "}
            <Link
              href={`/${locale}/auth?mode=login`}
              className="bg-gradient-to-r from-[#4AFF35] to-[#02FEE4] bg-clip-text text-transparent underline"
            >
              Login
            </Link>
          </>
        ) : step === 1 ? (
          "Enter Your business data"
        ) : step === 2 ? (
          "Set account password"
        ) : step === 3 ? (
          verificationSubStep === "request" ? (
            "Verify Your Account"
          ) : (
            "Enter Verification Code"
          )
        ) : (
          "Complete Your Purchase"
        )}
      </p>

      <div className="mx-auto mb-12 flex w-full max-w-2xl items-center justify-center px-4">
        {[0, 1, 2, 3, 4].map((s, idx) => (
          <Fragment key={s}>
            <div
              className={cn(
                "z-10 flex h-7 w-7 items-center justify-center rounded-full border-[1px] transition-all duration-500 md:h-10 md:w-10 md:border-2",
                s < step
                  ? "border-transparent bg-gradient-to-br from-[#4AFF35] to-[#02FEE4] text-white"
                  : s === step
                    ? "border-[#4AFF35] text-[#4AFF35] shadow-[0_0_15px_rgba(74,255,53,0.4)]"
                    : "border-white bg-[#141B34] text-white",
              )}
            >
              {s < step ? (
                <Check className="h-5 w-5 stroke-[4px]" />
              ) : (
                <span className="font-oxanium text-base font-bold md:text-xl">
                  {s + 1}
                </span>
              )}
            </div>
            {idx !== 4 && (
              <div className="relative h-[2px] flex-1 bg-white/10">
                <div
                  className={cn(
                    "absolute h-full bg-gradient-to-r from-[#4AFF35] to-[#02FEE4] transition-all duration-700",
                    s < step ? "w-full" : "w-0",
                  )}
                />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        {step === 0 && (
          <PersonalInfoStep
            formData={formData}
            setFormData={setFormData}
            classes={classes}
            locale={locale}
          />
        )}
        {step === 1 && (
          <BusinessDataStep
            formData={formData}
            setFormData={setFormData}
            classes={classes}
          />
        )}
        {step === 2 && (
          <PasswordStep
            formData={formData}
            setFormData={setFormData}
            classes={classes}
            locale={locale}
          />
        )}
        {step === 3 && (
          <VerificationStep
            formData={formData}
            setFormData={setFormData}
            classes={classes}
            subStep={verificationSubStep}
            otp={otp}
            handleOtpChange={handleOtpChange}
            handleOtpKeyDown={handleOtpKeyDown}
            otpRefs={otpRefs}
            locale={locale}
          />
        )}
        {step === 4 && (
          <BillingStep
            formData={formData}
            setFormData={setFormData}
            classes={classes}
          />
        )}

        <div className="pt-8">
          <GradientButton
            fullWidth
            variant="gradient2"
            onClick={step === 4 ? () => console.log("Submit") : handleNext}
            disabled={!isStepValid(step) || loading}
          >
            {loading
              ? "Processing..."
              : step === 3 && verificationSubStep === "request"
                ? "Send Verification Code"
                : step === 4
                  ? "Complete Purchase"
                  : "Continue"}
          </GradientButton>
        </div>
      </form>
    </div>
  );
}
