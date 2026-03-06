export default function IntegrationLogos() {
  const logos = [
    { src: "/images/footer/open.png", alt: "OpenCart" },
    { src: "/images/footer/magento.png", alt: "Magento" },
    { src: "/images/footer/shopify.png", alt: "Shopify" },
    { src: "/images/footer/wooo.png", alt: "WooCommerce" },
    { src: "/images/footer/android.png", alt: "Android" },
    { src: "/images/footer/apple.png", alt: "Apple" },
  ];

  return (
    // ADD dir="ltr" HERE to isolate animation logic
    <div className="w-full bg-transparent pt-8 text-center" dir="ltr">
      {/* Container with Mask (Fades edges) */}
      <div className="relative mx-auto flex max-w-[100rem] overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        {/* Animated Wrapper */}
        <div className="group flex w-max min-w-full hover:[animation-play-state:paused]">
          {/* First Set */}
          <div className="animate-infinite-scroll flex shrink-0 items-center justify-around gap-[25px] sm:gap-12 pe-12">
            {logos.map((logo, index) => (
              <div key={`set1-${index}`}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-48 max-w-48 object-contain"
                />
              </div>
            ))}
          </div>

          {/* Second Set */}
          <div className="animate-infinite-scroll flex shrink-0 items-center justify-around gap-[25px] sm:gap-12 pe-12">
            {logos.map((logo, index) => (
              <div key={`set2-${index}`}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-48 max-w-48 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
