import { Building, CreditCard, Globe, Info } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { StepProps } from "../sign-up-form";
import { cn } from "@/lib/utils";
import { getAllCountries, getCountryCode } from "@/lib/country-utils";
import { useMemo } from "react";
import ReactCountryFlag from "react-country-flag";

export const BillingStep = ({ formData, setFormData, classes }: StepProps) => {
  const isBankTransfer = formData.paymentMethod === "bank_transfer";
  const countries = useMemo(() => getAllCountries(), []);
  const selectedCountryCode = getCountryCode(
    formData.billingCountry || formData.location,
  );

  // Shared Header Style from Figma Frame 1984077512
  const sectionHeaderClass =
    "flex h-[50px] w-full items-center rounded-lg bg-white/5 px-[10px] mb-6";
  const headerTextClass =
    "font-montserrat text-[20px] font-semibold text-[#FAFAFA]";

  return (
    <div className="font-montserrat flex flex-col gap-6">
      {/* Choose Your Plan Section */}
      <div className="flex flex-col gap-6">
        <div className={sectionHeaderClass}>
          <h2 className={headerTextClass}>Choose Your Plan</h2>
        </div>

        <div className="flex flex-col items-center gap-[25px] md:flex-row">
          {[
            {
              id: "annually",
              label: "Billed Annually",
              desc: "$5,000.00 / year (Recurring billing)",
            },
            {
              id: "monthly",
              label: "Billed Monthly",
              desc: "Price varies by currency and region",
            },
          ].map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() =>
                setFormData({ ...formData, billingCycle: plan.id })
              }
              className={cn(
                "relative flex h-[120px] w-full flex-1 flex-col items-start justify-center overflow-hidden rounded-2xl border p-6 transition-all duration-300",
                formData.billingCycle === plan.id
                  ? "border-white/20 bg-white/5"
                  : "border-white/10 bg-transparent",
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full border",
                      formData.billingCycle === plan.id
                        ? "border-white"
                        : "border-white/30",
                    )}
                  >
                    {formData.billingCycle === plan.id && (
                      <div className="h-3 w-3 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="text-lg font-semibold text-white">
                    {plan.label}
                  </span>
                </div>
                <span className="text-sm font-normal text-white/60">
                  {plan.desc}
                </span>
              </div>

              {formData.billingCycle === plan.id && (
                <>
                  <div className="absolute bottom-0 left-0 h-[2px] w-full bg-blue-500 shadow-[0_0_15px_3px_rgba(59,130,246,0.8)]" />
                  <div className="absolute bottom-[-2px] left-1/2 h-[10px] w-1/2 -translate-x-1/2 bg-blue-400 opacity-40 blur-lg" />
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Payment Details Section */}
      <div className="flex flex-col gap-5">
        <h2 className={headerTextClass}>Payment Details</h2>

        <div className="flex w-full items-center justify-center gap-4">
          <div className="flex w-full flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            {/* Credit Card with Select */}
            <div className="flex w-full flex-col gap-4 md:w-fit md:flex-row">
              <label className="flex cursor-pointer items-center gap-2">
                <div
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full border",
                    formData.paymentMethod === "credit_card"
                      ? "border-white"
                      : "border-[#FAFAFA]",
                  )}
                >
                  {formData.paymentMethod === "credit_card" && (
                    <div className="h-3 w-3 rounded-full bg-white" />
                  )}
                </div>
                <input
                  type="radio"
                  className="hidden"
                  onChange={() =>
                    setFormData({ ...formData, paymentMethod: "credit_card" })
                  }
                  checked={formData.paymentMethod === "credit_card"}
                />
                <span className="text-sm font-medium text-white">
                  Credit card
                </span>
              </label>
              <Select defaultValue="visa">
                <SelectTrigger className="h-10 w-full border-none bg-white/5 text-base text-[#FAFAFA] md:w-[147px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-white/10 bg-[#0A0A0A] text-white">
                  <SelectItem value="visa">Visa</SelectItem>
                  <SelectItem value="mastercard">MasterCard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* PayPal */}
            <label className="flex cursor-pointer items-center gap-2">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border",
                  formData.paymentMethod === "paypal"
                    ? "border-white"
                    : "border-[#FAFAFA]",
                )}
              >
                {formData.paymentMethod === "paypal" && (
                  <div className="h-3 w-3 rounded-full bg-white" />
                )}
              </div>
              <input
                type="radio"
                className="hidden"
                onChange={() =>
                  setFormData({ ...formData, paymentMethod: "paypal" })
                }
                checked={formData.paymentMethod === "paypal"}
              />
              <span className="text-sm font-medium text-white">PayPal</span>
            </label>

            {/* Bank Transfer */}
            <label className="flex cursor-pointer items-center gap-2">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border",
                  formData.paymentMethod === "bank_transfer"
                    ? "border-white"
                    : "border-[#FAFAFA]",
                )}
              >
                {formData.paymentMethod === "bank_transfer" && (
                  <div className="h-3 w-3 rounded-full bg-white" />
                )}
              </div>
              <input
                type="radio"
                className="hidden"
                onChange={() =>
                  setFormData({ ...formData, paymentMethod: "bank_transfer" })
                }
                checked={formData.paymentMethod === "bank_transfer"}
              />
              <span className="text-sm font-medium text-white">
                Direct Bank Transfer
              </span>
            </label>
          </div>
        </div>

        {!isBankTransfer ? (
          <div className="flex flex-col gap-5">
            {/* Card Number */}
            <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-3">
              <Label className="text-sm font-medium text-[#CECFD2]">
                Card Number
              </Label>
              <Input
                placeholder="XXXX XXXX XXXX XXXX"
                className="h-10 border-none bg-white/5 text-base text-[#85888E] focus-visible:ring-0"
              />
            </div>

            {/* Expiration and CVV Row */}
            <div className="flex flex-col gap-2 rounded-lg md:bg-white/5 md:p-3">
              <Label className="hidden text-sm font-medium text-[#CECFD2] md:block">
                Expiration date
              </Label>
              <div className="flex flex-col gap-5 md:flex-row md:gap-2">
                <div className="flex w-full flex-col gap-2 rounded-lg bg-white/5 p-3 md:bg-transparent md:p-0">
                  <Label className="block text-sm font-medium text-[#CECFD2] md:hidden">
                    Month
                  </Label>
                  <Select>
                    <SelectTrigger className="h-10 border-none bg-white/5">
                      <SelectValue placeholder="May" />
                    </SelectTrigger>
                  </Select>
                </div>
                <div className="flex w-full flex-col gap-2 rounded-lg bg-white/5 p-3 md:bg-transparent md:p-0">
                  <Label className="block text-sm font-medium text-[#CECFD2] md:hidden">
                    Year
                  </Label>
                  <Select>
                    <SelectTrigger className="h-10 border-none bg-white/5">
                      <SelectValue placeholder="2025" />
                    </SelectTrigger>
                  </Select>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-2">
              <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-3">
                <Label className="text-sm font-medium text-[#CECFD2]">
                  Security Code
                </Label>
                <Input
                  placeholder="********"
                  className="h-10 border-none bg-white/5"
                />
              </div>
              <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-3">
                <Label className="text-sm font-medium text-[#CECFD2]">
                  CVV
                </Label>
                <Input
                  placeholder="XXX"
                  className="h-10 border-none bg-white/5"
                />
              </div>
            </div>

            {/* Billing Address Sub-Header */}
            <h2 className={headerTextClass}>Billing Address</h2>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-3">
                <Label className="text-sm font-medium text-[#CECFD2]">
                  Company Name
                </Label>
                <Input
                  placeholder="Company Name"
                  className="h-10 border-none bg-white/5 text-base md:text-xl"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-3">
                  <Label className="text-sm font-medium text-[#CECFD2]">
                    Country
                  </Label>
                  <Select
                    value={formData.billingCountry || formData.location}
                    onValueChange={(v) =>
                      setFormData({ ...formData, billingCountry: v })
                    }
                  >
                    <SelectTrigger className="h-10 border-none bg-white/5 shadow-none">
                      <div className="flex items-center gap-2">
                        <ReactCountryFlag
                          countryCode={selectedCountryCode}
                          svg
                          style={{ width: "1.5em", height: "1.5em" }}
                        />
                        <span>
                          {formData.billingCountry || formData.location}
                        </span>
                      </div>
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
                            <span>{country.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-3">
                  <Label className="text-sm font-medium text-[#CECFD2]">
                    City
                  </Label>
                  <Input
                    placeholder="Kuwait City"
                    className="h-10 border-none bg-white/5 text-sm md:text-xl"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-3">
                <Label className="text-sm font-medium text-[#CECFD2]">
                  Postal Code
                </Label>
                <Input
                  placeholder="Enter Postal Code"
                  className="h-10 border-none bg-white/5 text-sm md:text-xl"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {/* Direct Bank Transfer Details UI */}
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="mb-4 border-b border-white/10 pb-2 text-sm font-semibold text-white">
                Bank Transfer Details
              </p>
              <div className="grid grid-cols-2 gap-y-4 text-xs">
                <p>
                  <span className="text-white">Account Name:</span>{" "}
                  <span className="text-white/60">Novagates Tech LLC</span>
                </p>
                <p>
                  <span className="text-white">Account Number:</span>{" "}
                  <span className="text-white/60">1234567890</span>
                </p>
                <p>
                  <span className="text-white">Bank Name:</span>{" "}
                  <span className="text-white/60">Kuwait Bank</span>
                </p>
                <p>
                  <span className="text-white">Branch Name:</span>{" "}
                  <span className="text-white/60">Main Branch</span>
                </p>
                <p>
                  <span className="text-white">SWIFT:</span>{" "}
                  <span className="text-white/60">KWBK KW22</span>
                </p>
                <p>
                  <span className="text-white">Currency:</span>{" "}
                  <span className="text-white/60">USD</span>
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <Label className="mb-2 block text-xs text-white/60">
                Verify Payment
              </Label>
              <div className="flex items-center justify-between rounded border border-white/5 bg-white/5 p-2">
                <span className="text-sm text-white/40">
                  Upload Transfer Receipt
                </span>
                <Button
                  size="sm"
                  className="bg-[#4AFF35] text-black hover:bg-[#4AFF35]/80"
                >
                  Upload
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="mb-4 border-b border-white/10 pb-2 text-sm font-semibold text-white">
                Company Details
              </p>
              <div className="grid grid-cols-2 gap-y-4 text-xs">
                <p>
                  <span className="text-white">Company Name:</span>{" "}
                  <span className="text-white/60">Your Company</span>
                </p>
                <p>
                  <span className="text-white">Phone Number:</span>{" "}
                  <span className="text-white/60">+965 12345678</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <p>
        *An email confirmation will be send to you with your username and
        password to access your dashboard within 24 working hours.
      </p>

      {/* Subscription Summary */}
      <div className="flex flex-col gap-4 rounded-lg bg-white/5 p-3">
        <p className="text-sm font-medium text-[#CECFD2]">Order Summary</p>
        <div className="flex w-full flex-col gap-2 rounded-lg bg-white/5 p-3 md:bg-transparent md:p-0">
          <p className="text-xl font-semibold text-[#FAFAFA]">
            Confirm Subscription
          </p>
          <p className="max-w-lg text-lg font-medium text-[#FAFAFA]">
            Your subscription renews automatically at the listed rate. You may
            cancel anytime, effective at the end of the current period
          </p>
          <div className="flex items-center justify-between border-t border-white/10 pt-2">
            <span className="text-lg font-bold text-[#FAFAFA]">
              Total: $5,000.00 USD
            </span>
          </div>
        </div>
      </div>

      {/* Checkboxes with Figma #FFE7E7 logic */}
      <div className="flex flex-col gap-3">
        {[
          { id: "agreedToTerms", label: "I Agree To The Terms & Conditions" },
          { id: "agreedToPrivacy", label: "I Agree To The Privacy Policy" },
          { id: "agreedToLicense", label: "I Agree To The License Agreement" },
        ].map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <Checkbox
              id={item.id}
              checked={(formData as any)[item.id]}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, [item.id]: !!checked })
              }
              className="h-4 w-4 rounded border-[#FFE7E7] data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#4AFF35] data-[state=checked]:to-[#02FEE4]"
            />
            <Label
              htmlFor={item.id}
              className="cursor-pointer text-sm font-medium text-[#FFE7E7]"
            >
              {item.label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};
