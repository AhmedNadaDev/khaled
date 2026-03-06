import FooterButton from "../button/footer-button";
import GradientButton from "../button/gradient-button";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";

interface FooterProps {
  dict: any;
  locale: string;
}

export const Footer = ({ dict, locale }: FooterProps) => {
  const isMobile = useIsMobile();

  return (
    <footer className="boxed-section relative overflow-hidden bg-black py-16">
      <div>
        {/* Footer Header */}
        <div
          className={`mb-16 space-y-12 ${isMobile ? "text-center" : "text-center"}`}
        >
          <div className="mx-auto max-w-3xl space-y-4">
            <h2 className="font-oxanium text-2xl font-bold text-white lg:text-3xl">
              {dict?.footer?.title || "Start Growing With Novagates"}
            </h2>
            <p className="font-montserrat text-lg leading-7 lg:text-xl">
              {dict?.footer?.description ||
                "NovaGates delivers cutting-edge solutions that are secure, scalable, and customer-focused."}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex justify-center">
            <GradientButton variant="blue">
              {dict?.footer?.developerPortal || "Developer portal"}
            </GradientButton>
          </div>
        </div>

        {/* Footer Links */}
        <div
          className={`mb-12 ${isMobile ? "flex flex-col gap-8" : "grid grid-cols-3 lg:grid-cols-6 gap-8"}`}
        >
          {/* Mobile Layout - Two Columns */}
          {isMobile ? (
            <div className="flex gap-16">
              {/* Left Column */}
              <div className="flex flex-col gap-8">
                {/* Gates */}
                <div>
                  <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                    {dict?.footer?.sections?.gates?.title || "Gates"}
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="/gate/vto"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.gates?.links?.[0] ||
                          "VTO Tech"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/ai-tech"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.gates?.links?.[1] || "AI Tech"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/ai-assistant"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.gates?.links?.[2] ||
                          "AI Assistant"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/ar-home"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.gates?.links?.[3] || "AR Home"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/visualization-tech"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.gates?.links?.[4] ||
                          "Visualization Tech"}
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Hubs */}
                <div>
                  <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                    {dict?.footer?.sections?.hubs?.title || "Hubs"}
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="/hub/makeup"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[0] || "Makeup"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/accessories"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[1] ||
                          "Accessories"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/lenses"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[2] || "Lenses"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/nails"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[3] || "Nails"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/hair"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[4] || "Hair"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/mix-and-match"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[5] ||
                          "Mix'nMatch"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/skin"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[6] || "Skin"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/face"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[7] || "Face"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/luxe-look"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[8] ||
                          "Luxe Look"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/smart-mirror"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.hubs?.links?.[9] ||
                          "Smart Mirror Glam"}
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                    {dict?.footer?.sections?.company?.title || "Company"}
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="/contact"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.contactUs || "Contact Us"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/about"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.company?.links?.[0] ||
                          "About Us"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/blog"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.company?.links?.[2] || "Blog"}
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Support */}
                <div>
                  <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                    {dict?.footer?.sections?.resources?.title || "Support"}
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="/faq"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.resources?.links?.[1] || "FAQ"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/terms"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.legal?.links?.[0] ||
                          "Terms & Conditions"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/privacy"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.legal?.links?.[1] ||
                          "Privacy Policy"}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-8">
                {/* Suites */}
                <div>
                  <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                    {dict?.footer?.sections?.suites?.title || "Suites"}
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="/hub/makeup/lip-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[0] || "Lips"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/makeup/eye-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[1] || "Eyes"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/makeup/face-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[2] || "Face"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/accessories/head-accessories-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[3] ||
                          "Head Accessories"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/accessories/face-accessories-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[2] || "Face"}{" "}
                        Accessories
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/accessories/neck-accessories-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[5] ||
                          "Neck Accessories"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/accessories/hand-accessories-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[6] ||
                          "Hand Accessories"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/makeup/makeup-mix-and-match-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[7] ||
                          "Makeup Mix'nMatch"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/makeup/mix-and-match-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[8] ||
                          "Accessories Mix'nMatch"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/makeup/mix-and-match-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[9] ||
                          "Makeup & Accessories Mix'nMatch"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/ar-home/ar-interior-suite"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[7] ||
                          "AR Interior"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/space-visualization"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[8] ||
                          "Space Visualization"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/visualization-tech"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[9] ||
                          "Product Visualization"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hub/skin"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[1] ||
                          "Skin Insight"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/tech/face-analyzer"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suites?.links?.[2] || "Face"}{" "}
                        Analyzer
                      </a>
                    </li>
                    <li>
                      <a
                        href="/tech/personality-finder"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[3] ||
                          "Personality Finder"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/tech/style-scanner"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[4] ||
                          "Style Scanner Tech"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/tech/look-book"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[5] ||
                          "Look Book"}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/gate/ai-assistant"
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {dict?.footer?.sections?.suitesRight?.links?.[6] ||
                          "AI Glam Assistant"}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Layout - Original Grid */}
              {/* Gates */}
              <div>
                <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                  {dict?.footer?.sections?.gates?.title || "Gates"}
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/gate/vto"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.gates?.links?.[0] || "VTO Tech"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/ai-tech"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.gates?.links?.[1] || "AI Tech"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/ai-assistant"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.gates?.links?.[2] ||
                        "AI Assistant"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/ar-home"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.gates?.links?.[3] || "AR Home"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/visualization-tech"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.gates?.links?.[4] ||
                        "Visualization Tech"}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Hubs */}
              <div>
                <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                  {dict?.footer?.sections?.hubs?.title || "Hubs"}
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/hub/makeup"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[0] || "Makeup"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/accessories"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[1] ||
                        "Accessories"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/lenses"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[2] || "Lenses"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/nails"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[3] || "Nails"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/hair"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[4] || "Hair"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/mix-and-match"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[5] || "Mix'nMatch"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/skin"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[6] || "Skin"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/face"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[7] || "Face"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/luxe-look"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[8] || "Luxe Look"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/smart-mirror"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.hubs?.links?.[9] ||
                        "Smart Mirror Glam"}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Suites */}
              <div>
                <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                  {dict?.footer?.sections?.suites?.title || "Suites"}
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/hub/makeup/lip-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[0] || "Lips"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/makeup/eye-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[1] || "Eyes"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/makeup/face-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[2] || "Face"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/accessories/head-accessories-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[3] ||
                        "Head Accessories"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/accessories/face-accessories-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[4] ||
                        "Face Accessories"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/accessories/neck-accessories-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[5] ||
                        "Neck Accessories"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/accessories/hand-accessories-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[6] ||
                        "Hand Accessories"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/makeup/makeup-mix-and-match-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[7] ||
                        "Makeup Mix'nMatch"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/makeup/mix-and-match-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[8] ||
                        "Accessories Mix'nMatch"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hub/makeup/mix-and-match-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suites?.links?.[9] ||
                        "Makeup & Accessories Mix'nMatch"}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Suites Extended */}
              <div className="mt-8 md:mt-0 lg:mt-8">
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/hub/skin"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[1] ||
                        "Skin Insight"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/tech/face-analyzer"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[2] ||
                        "Face Analyzer"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/tech/personality-finder"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[3] ||
                        "Personality Finder"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/tech/style-scanner"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[4] ||
                        "Style Scanner Tech"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/tech/look-book"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[5] ||
                        "Look Book"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/ai-assistant"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[6] ||
                        "AI Glam Assistant"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/ar-home/ar-interior-suite"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[7] ||
                        "AR Interior"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/space-visualization"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[8] ||
                        "Space Visualization"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gate/visualization-tech"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.suitesRight?.links?.[9] ||
                        "Product Visualization"}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                  {dict?.footer?.sections?.company?.title || "Company"}
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/contact"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.contactUs || "Contact Us"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.company?.links?.[0] ||
                        "About Us"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.company?.links?.[2] || "Blog"}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="font-oxanium mb-4 text-lg font-bold text-white">
                  {dict?.footer?.sections?.resources?.title || "Support"}
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/faq"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.resources?.links?.[1] || "FAQ"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/terms"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.legal?.links?.[0] ||
                        "Terms & Conditions"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/privacy"
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {dict?.footer?.sections?.legal?.links?.[1] ||
                        "Privacy Policy"}
                    </a>
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Footer Bottom */}
        <div className="relative pt-8">
          {/* White line separator */}
          <div className="mb-8 h-px w-[120%] bg-white"></div>

          {/* Footer Bottom Content */}
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Left Side - Logo and Copyright */}
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
              {/* Logo */}
              <div className="flex items-center">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/df419664e71fa8ebfddd441ea0619b5646a5f378?width=447"
                  alt="NOVAGATES"
                  className="h-auto w-24 sm:w-28 md:w-32 lg:w-36"
                />
              </div>

              {/* Copyright */}
              <div className="text-[#E4E7EC]">
                {dict?.footer?.copyright ||
                  "©2025 Novagates. All rights reserved."}{" "}
                {process.env.NEXT_PUBLIC_COMMIT_ID && (
                  <span className="text-gray-500 text-xs">
                    v{process.env.NEXT_PUBLIC_COMMIT_ID}
                  </span>
                )}
              </div>
            </div>

            {/* Right Side - Social Media Links */}
            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <a
                href="https://linkedin.com/company/novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/linkedIn.svg"
                  alt={dict?.footer?.sections?.social?.links?.[1] || "LinkedIn"}
                />
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com/novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/facebook.svg"
                  alt={dict?.footer?.sections?.social?.links?.[2] || "Facebook"}
                />
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/instagram.svg"
                  alt={
                    dict?.footer?.sections?.social?.links?.[3] || "Instagram"
                  }
                />
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com/@novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/tiktok.svg"
                  alt={dict?.footer?.sections?.social?.links?.[4] || "TikTok"}
                />
              </a>

              {/* X (Twitter) */}
              <a
                href="https://twitter.com/novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/x.svg"
                  alt={
                    dict?.footer?.sections?.social?.links?.[0] || "X (Twitter)"
                  }
                />
              </a>

              {/* Snapchat */}
              <a
                href="https://snapchat.com/add/novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/snapchat.svg"
                  alt={dict?.footer?.sections?.social?.links?.[5] || "Snapchat"}
                />
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com/@novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/youtube.svg"
                  alt={dict?.footer?.sections?.social?.links?.[6] || "YouTube"}
                />
              </a>

              {/* Threads */}
              <a
                href="https://threads.com/novagates"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/svgs/footer/threads.svg"
                  alt={dict?.footer?.contactUs || "Contact"}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
