import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ReactCountryFlag from "react-country-flag";
import type { StepProps } from "../sign-up-form";
import { getAllCountries, getCountryCode } from "@/lib/country-utils";
import { useMemo } from "react";

export const BusinessDataStep = ({
  formData,
  setFormData,
  classes,
}: StepProps) => {
  const countries = useMemo(() => getAllCountries(), []);
  const selectedCountryCode = getCountryCode(formData.location);

  return (
    <div className="space-y-4">
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Company Name
        </Label>
        <div className={classes.inner}>
          <Input
            value={formData.companyName}
            onChange={(e) =>
              setFormData({ ...formData, companyName: e.target.value })
            }
            className={classes.input}
            placeholder="Dior"
          />
        </div>
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Business Type
        </Label>
        <div className={classes.inner}>
          <Select
            value={formData.businessType}
            onValueChange={(v) => setFormData({ ...formData, businessType: v })}
          >
            <SelectTrigger className={classes.input}>
              <SelectValue placeholder="Brand" />
            </SelectTrigger>
            <SelectContent className="bg-nova-dark border-white/10 text-white">
              <SelectItem value="RETAILER">Retailer</SelectItem>
              <SelectItem value="BRAND">Brand</SelectItem>
              <SelectItem value="DISTRIBUTOR">Distributor</SelectItem>
              <SelectItem value="AGENCY">Agency</SelectItem>
              <SelectItem value="OTHER">Others</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Business Location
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
          Company Size
        </Label>
        <div className={classes.inner}>
          <Select
            value={formData.companySize}
            onValueChange={(v) => setFormData({ ...formData, companySize: v })}
          >
            <SelectTrigger className={classes.input}>
              <SelectValue placeholder="201-500 employees" />
            </SelectTrigger>
            <SelectContent className="bg-nova-dark border-white/10 text-white">
              <SelectItem value="1-50">1-50 employees</SelectItem>
              <SelectItem value="51-200">51-200 employees</SelectItem>
              <SelectItem value="201-500">201-500 employees</SelectItem>
              <SelectItem value="500+">500+ employees</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Which Ecommerce Platform Use?
        </Label>
        <div className={classes.inner}>
          <Select
            value={formData.ecommercePlatform}
            onValueChange={(v) =>
              setFormData({ ...formData, ecommercePlatform: v })
            }
          >
            <SelectTrigger className={classes.input}>
              <SelectValue placeholder="WooCommerce" />
            </SelectTrigger>
            <SelectContent className="bg-nova-dark border-white/10 text-white">
              <SelectItem value="SHOPIFY">Shopify</SelectItem>
              <SelectItem value="WOOCOMMERCE">WooCommerce</SelectItem>
              <SelectItem value="OPENCART">Opencart</SelectItem>
              <SelectItem value="MAGENTO">Magento</SelectItem>
              <SelectItem value="IOS">iOS</SelectItem>
              <SelectItem value="ANDROID">Android</SelectItem>
              <SelectItem value="OTHERS">Others</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Share More Information*
        </Label>
        <div className="relative flex min-h-32 items-start rounded-lg border border-white/20 bg-white/10 px-3 py-2 transition-all focus-within:border-white/40">
          <textarea
            value={formData.platformNotes}
            onChange={(e) =>
              setFormData({ ...formData, platformNotes: e.target.value })
            }
            className="h-full w-full resize-none border-0 bg-transparent p-0 text-white outline-none placeholder:text-white/20 focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            placeholder="Tell Us about Your Business"
          />
        </div>
      </div>
    </div>
  );
};
