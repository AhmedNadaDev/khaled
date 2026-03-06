interface AuroraPlatformsProps {
  dict?: {
    auroraPlatforms?: {
      title: string;
      subtitle: string;
      description: string;
      sdkOptions: {
        website: {
          title: string;
        };
        mobile: {
          title: string;
        };
      };
      platforms: Array<{
        name: string;
        logo: string;
      }>;
    };
  };
  locale?: string;
}

export default function AuroraPlatforms({ dict, locale }: AuroraPlatformsProps) {
  const isRTL = locale === 'ar';

  // Fallback data when dict is not provided
  const fallbackData = {
    title: "Are You Ready To Launch?",
    subtitle: "Smooth Integrations with Leading Platforms",
    description: "Our SDKs and plugins for Websites & Mobile Applications are designed to connect effortlessly with the world's most trusted platforms allowing easy integration into your brand sites. Whether you're running an online store or a mobile app, we've got you covered.",
    sdkOptions: {
      website: {
        title: "SDKs & Plugins For Websites"
      },
      mobile: {
        title: "Native SDKs For Mobile Apps"
      }
    },
    platforms: [
      {
        name: "OpenCart",
        logo: "https://api.builder.io/api/v1/image/assets/TEMP/fa46a05613955e9506e96ba086b0b64420509dd1?width=600",
      },
      {
        name: "Magento",
        logo: "https://api.builder.io/api/v1/image/assets/TEMP/c9178345148fdb7964e0e210efa58b06bbb87c71?width=600",
      },
      {
        name: "Shopify",
        logo: "https://api.builder.io/api/v1/image/assets/TEMP/530d6d839a6bcd646da7046d1beb90fa8b96bdd7?width=600",
      },
      {
        name: "WooCommerce",
        logo: "https://api.builder.io/api/v1/image/assets/TEMP/5d8cb8f25bcd43b1c716961c2e6919e0a6685db1?width=600",
      },
    ]
  };

  const data = dict?.auroraPlatforms || fallbackData;

  return (
    <section className={`relative min-h-screen overflow-hidden`}>
      {/* Video Background */}
      <div className="absolute inset-0 h-full w-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          style={{
            objectPosition: "center center",
            transform: "scale(5.0)",
            width: "100%",
            height: "100%",
          }}
        >
          <source src="/videos/bg-aurora.mp4" type="video/mp4" />
        </video>
        {/* Overlay untuk meningkatkan readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl text-center">
          {/* Header */}
          <div className="mb-8 sm:mb-12 lg:mb-16">
            <h2 className="font-oxanium mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white lg:text-5xl xl:text-6xl">
              {data.title}
            </h2>
            <h3 className="font-oxanium mb-4 sm:mb-6 text-xl sm:text-2xl font-bold text-white lg:text-3xl xl:text-4xl">
              {data.subtitle}
            </h3>
            <p className="font-montserrat mx-auto max-w-3xl text-base sm:text-lg leading-relaxed text-white/90 lg:text-xl">
              {data.description}
            </p>
          </div>

          {/* SDK Options */}
          <div className="mx-auto mb-8 sm:mb-12 lg:mb-16 flex max-w-4xl flex-col gap-4 sm:gap-6 lg:gap-8 sm:flex-row">
            {/* Website SDKs */}
            <div className="relative flex-1">
              <div className="flex h-28 sm:h-32 lg:h-36 flex-col justify-between rounded-xl sm:rounded-2xl border border-white/20 bg-white/10 p-4 sm:p-5 lg:p-6 backdrop-blur-sm">
                <div className="flex flex-col items-center gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl border border-white/20 bg-white/10">
                    {/* Globe Icon */}
                    <svg
                      className="h-6 w-6"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <ellipse
                        cx="12"
                        cy="12"
                        rx="4"
                        ry="9"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M20.5 9H3.5"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="8"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M20.5 15H3.5"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h4 className="font-montserrat text-center text-lg sm:text-xl font-bold text-white">
                    {data.sdkOptions.website.title}
                  </h4>
                </div>
                <div className="h-3 bg-gradient-to-r from-blue-400 to-purple-400 opacity-50 blur-xl"></div>
              </div>
            </div>

            {/* Mobile SDKs */}
            <div className="relative flex-1">
              <div className="flex h-28 sm:h-32 lg:h-36 flex-col justify-between rounded-xl sm:rounded-2xl border border-white/20 bg-white/10 p-4 sm:p-5 lg:p-6 backdrop-blur-sm">
                <div className="flex flex-col items-center gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl border border-white/20 bg-white/10">
                    {/* Mobile Icon */}
                    <svg
                      className="h-6 w-6"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.49898 2.99634V4.79709C9.47401 5.10014 9.69661 5.36725 9.99919 5.39734H14.0009C14.3034 5.36725 14.526 5.10014 14.5011 4.79709V2.99634"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.99915 18.0026H14.0008"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M16.0016 21.0038H7.99827C6.89324 21.0038 5.99744 20.108 5.99744 19.003V4.99717C5.99744 3.89214 6.89324 2.99634 7.99827 2.99634H16.0016C17.1066 2.99634 18.0024 3.89214 18.0024 4.99717V19.003C18.0024 20.108 17.1066 21.0038 16.0016 21.0038Z"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h4 className="font-montserrat text-center text-lg sm:text-xl font-bold text-white">
                    {data.sdkOptions.mobile.title}
                  </h4>
                </div>
                <div className="h-3 bg-gradient-to-r from-green-400 to-blue-400 opacity-50 blur-xl"></div>
              </div>
            </div>
          </div>

          {/* Platform Logos */}
          <div className="relative">
            <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-8 overflow-hidden pb-4 sm:pb-6">
              <div className="flex animate-pulse items-center gap-8 sm:gap-12 lg:gap-20">
                {data.platforms.map((platform, index) => (
                  <div key={index} className="flex-shrink-0">
                    <img
                      src={platform.logo}
                      alt={platform.name}
                      className="h-12 w-auto object-contain opacity-70 transition-opacity hover:opacity-100 sm:h-14 lg:h-20"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
