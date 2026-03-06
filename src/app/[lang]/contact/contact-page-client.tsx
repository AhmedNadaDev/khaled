"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { useIsMobile } from "@/hooks/use-mobile";
import { Mail, MapPin, Phone } from "lucide-react";
import React, { useState } from "react";
import GradientButton from "@/components/button/gradient-button";

interface ContactPageClientProps {
  dict: any;
  locale: string;
}

const ContactPageClient = ({ dict, locale }: ContactPageClientProps) => {
  const isMobile = useIsMobile();
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    countryCode: "+1",
    inquiry: "",
    companyName: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          type: "success",
          message: result.message || dict.contact.thankYouMessage,
        });
        // Reset form
        setFormData({
          email: "",
          phone: "",
          countryCode: "+1",
          inquiry: "",
          companyName: "",
          message: "",
        });
      } else {
        setSubmitStatus({
          type: "error",
          message: result.message || dict.contact.errorMessage,
        });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus({
        type: "error",
        message: dict.contact.networkError,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isRTL = locale === "ar";

  return (
    <div className="bg-nova-dark relative min-h-screen overflow-hidden">
      {/* Background gradient blur effect */}
      <div className="absolute top-0 left-1/2 h-[405px] w-[1064px] -translate-x-1/2 transform blur-3xl">
        <svg
          width="1264"
          height="505"
          viewBox="0 0 1264 505"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-10"
        >
          <g filter="url(#filter0_f_bg)">
            <path
              d="M366.125 0L918.385 0L1164 405H100L366.125 0Z"
              fill="#0074FF"
              fillOpacity="0.1"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_bg"
              x="0"
              y="-100"
              width="1264"
              height="605"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="50"
                result="effect1_foregroundBlur"
              />
            </filter>
          </defs>
        </svg>
      </div>

      <NovaGatesNavbar dict={dict} locale={locale} />

      <div className="relative z-10 flex min-h-[calc(100vh-120px)] items-center justify-center p-4 sm:p-6">
        {/* Background "CONTACT" text - hidden on mobile */}
        <div className="pointer-events-none absolute inset-0 hidden justify-center sm:flex">
          <h1
            className={`font-oxanium -z-10 bg-gradient-to-r from-gray-800/40 via-blue-900/40 to-gray-800/40 bg-clip-text text-[180px] leading-none font-bold text-transparent lg:text-[220px]`}
          >
            {isRTL ? "اتصل بنا" : "CONTACT"}
          </h1>
        </div>

        {/* Main Contact Container */}
        <div className="w-full max-w-7xl">
          <div
            className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16 ${isRTL ? "lg:grid-cols-12" : ""}`}
          >
            {/* Left Section - Get In Touch */}
            <div
              className={`space-y-8 py-2 lg:col-span-5 lg:py-8 ${isRTL ? "lg:order-2" : ""}`}
            >
              {/* Header Section - Center on mobile */}
              <div className={`space-y-8 ${isMobile ? "text-center" : ""}`}>
                {/* Contact US Tag */}
                <div
                  className={`rounded-full border border-white/30 bg-white/5 px-4 py-2 backdrop-blur-md ${isMobile ? "mx-auto inline-block" : "inline-block"}`}
                >
                  <span className="text-sm font-medium text-white/90">
                    {dict.contact.contactUs.split(" ")[0]}{" "}
                    <span className="bg-gradient-to-r from-cyan-400 via-green-400 to-orange-400 bg-clip-text text-transparent">
                      {dict.contact.contactUs.split(" ")[1] || ""}
                    </span>
                  </span>
                </div>

                {/* Main Title */}
                <div>
                  <h1 className="mb-4 font-bold text-white lg:text-4xl">
                    {dict.contact.title}
                  </h1>
                  <p className="text-lg text-white/80 md:text-2xl">
                    {dict.contact.subtitle}
                  </p>
                </div>
              </div>

              {/* Contact Information Boxes - No center */}
              <div className="space-y-6">
                {/* Email Us */}
                <div className="rounded-md border border-white/30 bg-white/5 p-6 backdrop-blur-md">
                  <div className={`flex items-start space-x-4`}>
                    <div className="rounded-xl border border-white/30 bg-white/5 p-3">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-semibold text-white">
                        {dict.contact.emailUs}
                      </h3>
                      <p className="text-sm text-white/80 md:text-xs">
                        {dict.contact.contactInfo.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Call Us */}
                <div className="rounded-2xl border border-white/30 bg-white/5 p-6 backdrop-blur-md">
                  <div className={`flex items-start space-x-4`}>
                    <div className="rounded-xl border border-white/30 bg-white/5 p-3">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-semibold text-white">
                        {dict.contact.callUs}
                      </h3>
                      <p className="text-sm text-white/80 md:text-xs">
                        {dict.contact.contactInfo.phone}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visit Us */}
                <div className="rounded-2xl border border-white/30 bg-white/5 p-6 backdrop-blur-md">
                  <div className={`flex items-start space-x-4`}>
                    <div className="rounded-xl border border-white/30 bg-white/5 p-3">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-semibold text-white">
                        {dict.contact.visitUs}
                      </h3>
                      <p className="text-sm text-white/80 md:text-xs">
                        {dict.contact.contactInfo.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Contact Form */}
            <div
              className={`rounded-xl border border-white/30 bg-white/5 backdrop-blur-md lg:col-span-7 ${isMobile ? "p-4 sm:p-6" : "p-8"} overflow-hidden ${isRTL ? "lg:order-1" : ""}`}
            >
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* Send Your Message Title */}
                <div className="mb-4 text-center sm:mb-6">
                  <h2 className="bg-gradient-to-r from-cyan-400 via-green-400 to-orange-400 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
                    {dict.contact.sendYourMessage}
                  </h2>
                </div>

                {/* Status Message */}
                {submitStatus.type && (
                  <div
                    className={`rounded-md border p-4 ${
                      submitStatus.type === "success"
                        ? "border-green-500/30 bg-green-500/10 text-green-400"
                        : "border-red-500/30 bg-red-500/10 text-red-400"
                    }`}
                  >
                    <p className="text-sm font-medium">
                      {submitStatus.message}
                    </p>
                  </div>
                )}

                {/* Email Field */}
                <div className="rounded-md border border-white/10 px-3 py-2 backdrop-blur-sm">
                  <label
                    htmlFor="email"
                    className="mb-2 block px-1 font-medium text-white"
                  >
                    {dict.contact.email}
                  </label>
                  <div className="relative">
                    <Mail
                      className={`absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-white/50`}
                    />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={dict.contact.emailPlaceholder}
                      className={`w-full rounded-md border border-white/20 bg-white/10 py-3 ps-12 pe-4 text-white placeholder-white/50 transition-all focus:border-white/40 focus:bg-white/20 focus:outline-none`}
                      required
                    />
                  </div>
                </div>

                {/* Phone Number Field */}
                <div className="rounded-md border border-white/10 px-3 py-2 backdrop-blur-sm">
                  <label
                    htmlFor="phone"
                    className="mb-2 block px-1 font-medium text-white"
                  >
                    {dict.contact.phoneNumber}
                  </label>
                  <div className={`flex space-x-2 sm:space-x-3`}>
                    <select
                      name="countryCode"
                      className="w-28 rounded-md border border-white/20 bg-white/10 px-2 py-3 text-sm text-white transition-all focus:border-white/40 focus:bg-white/20 focus:outline-none sm:w-32 sm:px-3 sm:text-base [&>option]:text-gray-900"
                    >
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+1">🇨🇦 +1</option>
                      <option value="+7">🇷🇺 +7</option>
                      <option value="+20">🇪🇬 +20</option>
                      <option value="+27">🇿🇦 +27</option>
                      <option value="+30">🇬🇷 +30</option>
                      <option value="+31">🇳🇱 +31</option>
                      <option value="+32">🇧🇪 +32</option>
                      <option value="+33">🇫🇷 +33</option>
                      <option value="+34">🇪🇸 +34</option>
                      <option value="+39">🇮🇹 +39</option>
                      <option value="+41">🇨🇭 +41</option>
                      <option value="+43">🇦🇹 +43</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+45">🇩🇰 +45</option>
                      <option value="+46">🇸🇪 +46</option>
                      <option value="+47">🇳🇴 +47</option>
                      <option value="+49">🇩🇪 +49</option>
                      <option value="+60">🇲🇾 +60</option>
                      <option value="+61">🇦🇺 +61</option>
                      <option value="+62">🇮🇩 +62</option>
                      <option value="+63">🇵🇭 +63</option>
                      <option value="+64">🇳🇿 +64</option>
                      <option value="+65">🇸🇬 +65</option>
                      <option value="+66">🇹🇭 +66</option>
                      <option value="+81">🇯🇵 +81</option>
                      <option value="+82">🇰🇷 +82</option>
                      <option value="+84">🇻🇳 +84</option>
                      <option value="+86">🇨🇳 +86</option>
                      <option value="+90">🇹🇷 +90</option>
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+92">🇵🇰 +92</option>
                      <option value="+94">🇱🇰 +94</option>
                      <option value="+98">🇮🇷 +98</option>
                      <option value="+351">🇵🇹 +351</option>
                      <option value="+357">🇨🇾 +357</option>
                      <option value="+880">🇧🇩 +880</option>
                      <option value="+961">🇱🇧 +961</option>
                      <option value="+962">🇯🇴 +962</option>
                      <option value="+963">🇸🇾 +963</option>
                      <option value="+964">🇮🇶 +964</option>
                      <option value="+965">🇰🇼 +965</option>
                      <option value="+966">🇸🇦 +966</option>
                      <option value="+968">🇴🇲 +968</option>
                      <option value="+971">🇦🇪 +971</option>
                      <option value="+972">🇮🇱 +972</option>
                      <option value="+973">🇧🇭 +973</option>
                      <option value="+974">🇶🇦 +974</option>
                      <option value="+852">🇭🇰 +852</option>
                    </select>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={dict.contact.phonePlaceholder}
                      className="w-full flex-1 rounded-md border border-white/20 bg-white/10 px-3 py-3 text-sm text-white placeholder-white/50 transition-all focus:border-white/40 focus:bg-white/20 focus:outline-none sm:px-4 sm:text-base"
                      required
                    />
                  </div>
                </div>

                {/* Inquiry Field */}
                <div className="10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-md border border-white/10 px-3 py-2 backdrop-blur-sm">
                    <label
                      htmlFor="inquiry"
                      className="mb-2 block px-1 font-medium text-white"
                    >
                      {dict.contact.inquiry}
                    </label>
                    <select
                      id="inquiry"
                      name="inquiry"
                      value={formData.inquiry}
                      onChange={handleChange}
                      className="w-full rounded-md border border-white/20 bg-white/10 px-3 py-3 text-sm text-white transition-all focus:border-white/40 focus:bg-white/20 focus:outline-none sm:px-4 sm:text-base [&>option]:text-gray-900 [&>option:first-child]:text-white/70"
                      required
                    >
                      <option value="">{dict.contact.selectOption}</option>
                      <option value="pricing">
                        {dict.contact.inquiryOptions.pricing}
                      </option>
                      <option value="demo">
                        {dict.contact.inquiryOptions.demo}
                      </option>
                      <option value="integration">
                        {dict.contact.inquiryOptions.integration}
                      </option>
                      <option value="white-label">
                        {dict.contact.inquiryOptions.whiteLabel}
                      </option>
                      <option value="tailored">
                        {dict.contact.inquiryOptions.tailored}
                      </option>
                      <option value="consultation">
                        {dict.contact.inquiryOptions.consultation}
                      </option>
                      <option value="business">
                        {dict.contact.inquiryOptions.business}
                      </option>
                    </select>
                  </div>

                  {/* Company Name Field */}
                  <div className="rounded-md border border-white/10 px-3 py-2 backdrop-blur-sm">
                    <label
                      htmlFor="companyName"
                      className="mb-2 block px-1 font-medium text-white"
                    >
                      {dict.contact.companyName}
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder={dict.contact.companyPlaceholder}
                      className="w-full rounded-md border border-white/20 bg-white/10 px-3 py-3 text-sm text-white placeholder-white/50 transition-all focus:border-white/40 focus:bg-white/20 focus:outline-none sm:px-4 sm:text-base"
                      required
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div className="rounded-md border border-white/10 px-3 py-2 backdrop-blur-sm">
                  <label
                    htmlFor="message"
                    className="mb-2 block px-1 font-medium text-white"
                  >
                    {dict.contact.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={dict.contact.messagePlaceholder}
                    rows={4}
                    className="w-full resize-none rounded-md border border-white/20 bg-white/10 px-3 py-3 text-sm text-white placeholder-white/50 transition-all focus:border-white/40 focus:bg-white/20 focus:outline-none sm:px-4 sm:text-base"
                    required
                  />
                </div>

                {/* Send Button */}
                <div className="w-full">
                  <GradientButton
                    variant="gradient2"
                    fullWidth={true}
                    disabled={isSubmitting}
                    onClick={(e) => {
                      e?.preventDefault();
                      handleSubmit(e as any);
                    }}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                        <span>{dict.contact.sending}</span>
                      </div>
                    ) : (
                      dict.contact.sendYourMessage
                    )}
                  </GradientButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPageClient;
