import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import type { StepProps } from "../sign-up-form";
import {
  getAllCountries,
  getCountryCode,
  getCallingCode,
} from "@/lib/country-utils";
import { useMemo } from "react";

export const PersonalInfoStep = ({
  formData,
  setFormData,
  classes,
  locale,
}: StepProps & { locale: string }) => {
  const countries = useMemo(() => getAllCountries(), []);
  const selectedCountryCode = getCountryCode(formData.location);
  const phoneCountryCode = getCountryCode(
    formData.phoneCountry || formData.location,
  );
  const phoneCallingCode = getCallingCode(phoneCountryCode);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className={classes.outer}>
          <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
            First Name
          </Label>
          <div className={classes.inner}>
            <Input
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              className={classes.input}
              placeholder="John"
            />
          </div>
        </div>
        <div className={classes.outer}>
          <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
            Last Name
          </Label>
          <div className={classes.inner}>
            <Input
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              className={classes.input}
              placeholder="Doe"
            />
          </div>
        </div>
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Email
        </Label>
        <div className={classes.inner}>
          <Mail className="mr-3 h-4 w-4 text-white/60" />
          <Input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className={classes.input}
            placeholder="example@novagates.com"
          />
        </div>
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Country
        </Label>
        <div className={classes.inner}>
          <Select
            value={formData.location}
            onValueChange={(v) => setFormData({ ...formData, location: v })}
          >
            <SelectTrigger className={classes.input}>
              <div className="flex items-center gap-3">
                <ReactCountryFlag
                  countryCode={selectedCountryCode}
                  svg
                  style={{
                    width: "1.5em",
                    height: "1.5em",
                    borderRadius: "2px",
                  }}
                />
                <span>{formData.location}</span>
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
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Phone Number
        </Label>
        <div className={classes.inner}>
          <Select
            value={formData.phoneCountry || formData.location}
            onValueChange={(v) => setFormData({ ...formData, phoneCountry: v })}
          >
            <SelectTrigger
              className={`h-auto w-auto border-0 ${locale === "ar" ? "ml-3 border-l" : "mr-3 border-r"} border-white/10 bg-transparent focus:ring-0 md:pr-4`}
            >
              <SelectValue>
                <div className="flex items-center space-x-2">
                  <ReactCountryFlag
                    countryCode={phoneCountryCode}
                    svg
                    style={{
                      width: "1.5em",
                      height: "1.5em",
                      borderRadius: "2px",
                    }}
                  />
                  <span className="mr-4 text-sm font-medium text-white">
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
          <Input
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className={classes.input}
            placeholder="5555 5555"
          />
        </div>
      </div>
    </div>
  );
};
