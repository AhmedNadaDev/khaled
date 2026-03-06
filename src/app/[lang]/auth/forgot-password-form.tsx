"use client";

import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useEffect, useRef, useState, useMemo } from "react";

import GradientButton from "@/components/button/gradient-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ReactCountryFlag from "react-country-flag";
import { getAllCountries, getCountryCode, getCallingCode } from "@/lib/country-utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ResetTab = "email" | "whatsapp" | "phone";
type ResetStep = "request" | "otp" | "new_password";

export default function ForgotPasswordForm({
  t,
  tt,
  setAuthMode,
  setErrorMsg,
  setSuccessMsg,
}: any) {
  const [step, setStep] = useState<ResetStep>("request");
  const [activeTab, setActiveTab] = useState<ResetTab>("whatsapp");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneCountry, setPhoneCountry] = useState("Kuwait");
  const [loading, setLoading] = useState(false);

  // OTP State
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Password State
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const countries = useMemo(() => getAllCountries(), []);
  const phoneCountryCode = getCountryCode(phoneCountry);
  const phoneCallingCode = getCallingCode(phoneCountryCode);

  const novaGradient = "linear-gradient(90deg, #F7EC6F 0%, #7CF79D 100%)";

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setAuthMode("otp");
      setStep("otp");
    } catch (err: any) {
      setErrorMsg(err?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Mock API verify
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setAuthMode("password");
      setStep("new_password");
    } catch (err: any) {
      setErrorMsg("Invalid verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSuccessMsg("Password reset successfully!");
      setErrorMsg("");
      setAuthMode("login");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="animate-fade-in-up relative">
      <div className="relative z-10">
        <p className="font-oxanium my-6 text-center text-3xl font-semibold capitalize">
          {step === "request" && "reset Your password"}
          {step === "otp" && "Enter Verification Code"}
          {step === "new_password" && "Enter New Password"}
        </p>

        {step === "request" && (
          <>
            <div className="mb-8 flex items-center justify-center gap-8">
              {(["email", "whatsapp", "phone"] as ResetTab[]).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className="font-oxanium relative cursor-pointer px-6 py-2 text-lg capitalize transition-all duration-300"
                  >
                    <span
                      className={`relative z-10 ${isActive ? "text-white" : "text-white/40 hover:text-white/70"}`}
                      style={
                        isActive
                          ? { textShadow: "0 0 12px rgba(124,247,157,0.9)" }
                          : undefined
                      }
                    >
                      {tab}
                    </span>
                    {isActive && (
                      <div
                        className="absolute right-3 -bottom-1 left-3 h-[1px]"
                        style={{
                          background: novaGradient,
                          boxShadow: "0 0 12px rgba(124,247,157,0.9)",
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleRequestReset} className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <Label className="mb-3 block text-sm font-medium text-[#CECFD2]">
                  {activeTab === "email" ? "Email" : "Phone"}
                </Label>
                <div className="relative flex h-12 items-center rounded-lg border border-white/20 bg-white/10 px-3">
                  {activeTab !== "email" ? (
                    <Select
                      value={phoneCountry}
                      onValueChange={setPhoneCountry}
                    >
                      <SelectTrigger className="mr-3 h-auto w-auto border-0 border-r border-white/10 bg-transparent pr-4 focus:ring-0">
                        <SelectValue>
                          <div className="flex items-center space-x-2">
                            <ReactCountryFlag
                              countryCode={phoneCountryCode}
                              svg
                              style={{ width: "1.5em", height: "1.5em" }}
                            />
                            <span className="text-sm font-medium text-white">
                              {phoneCallingCode}
                            </span>
                          </div>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="bg-nova-dark border-white/10 text-white max-h-[300px]">
                        {countries.map((country) => (
                          <SelectItem key={country.code} value={country.name}>
                            <div className="flex items-center gap-2">
                              <ReactCountryFlag
                                countryCode={country.code}
                                svg
                                style={{ width: "1em", height: "1em" }}
                              />
                              <span className="text-sm">{getCallingCode(country.code)}</span>
                              <span className="text-xs text-white/60">{country.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Mail className="absolute left-3 h-4 w-4 text-white/60" />
                  )}
                  <Input
                    type={activeTab === "email" ? "email" : "tel"}
                    placeholder={
                      activeTab === "email" ? "Enter your email" : "*****748"
                    }
                    value={activeTab === "email" ? email : phoneNumber}
                    onChange={(e) =>
                      activeTab === "email"
                        ? setEmail(e.target.value)
                        : setPhoneNumber(e.target.value)
                    }
                    className={`h-full border-0 bg-transparent text-white outline-0 focus-visible:ring-0 focus-visible:ring-offset-0 ${activeTab === "email" ? "pl-10" : "pl-3"}`}
                    required
                  />
                </div>
              </div>
              <p className="my-6 max-w-[470px] text-[#667085]">
                We'll send a verification code to this email or phone number if
                it matches an existing Your Novagates account.
              </p>
              <GradientButton
                type="submit"
                disabled={loading}
                fullWidth
                variant="gradient2"
              >
                {loading ? "Sending..." : "Send Verification Code"}
              </GradientButton>
            </form>
          </>
        )}

        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-8">
            <div className="animate-fade-in w-full rounded-lg border border-[#4AFF35] bg-[#385235] px-[51px] py-[20px] text-center text-sm text-[#4AFF35]">
              <p>
                A verification code has been sent to your{" "}
                {activeTab === "email" ? "email" : "phone"}
              </p>
            </div>
            <div className="flex justify-between gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (otpRefs.current[index] = el)}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                  className="h-16 max-w-20 rounded-lg border border-white/10 bg-white/5 text-center text-2xl font-bold text-white focus:border-[#7CF79D] focus:outline-none"
                />
              ))}
            </div>
            <GradientButton
              type="submit"
              disabled={loading || otp.join("").length < 6}
              fullWidth
              variant="gradient2"
            >
              {loading ? "Verifying..." : "Verify Code"}
            </GradientButton>
          </form>
        )}

        {step === "new_password" && (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/10 p-4">
                <Label className="mb-2 block text-sm text-[#CECFD2]">
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="h-12 border-white/20 bg-white/10 text-white"
                    required
                  />
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/10 p-4">
                <Label className="mb-2 block text-sm text-[#CECFD2]">
                  Confirm Password
                </Label>
                <Input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-12 border-white/20 bg-white/10 text-white"
                  required
                />
              </div>
            </div>
            <p className="max-w-[470px] text-sm text-[#FBFFE5]">
              *Password should be 8 characters long with at least an upper case
              letter, a digit & a special character
            </p>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-white/10"
              />
              <span className="text-sm text-white/60">Remember Me</span>
            </div>
            <GradientButton
              type="submit"
              disabled={loading}
              fullWidth
              variant="gradient2"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </GradientButton>
          </form>
        )}
      </div>
    </div>
  );
}
