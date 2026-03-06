export default function ARHomeFeaturesSection() {
  const features = [
    {
      icon: "/images/hub/10.png",
      title: "True-to-Scale Placement",
      description:
        "Realistic, real-time product previews inside the customer's space",
    },
    {
      icon: "/images/hub/11.png",
      title: "Easy Integration",
      description: "Plug-and-play with websites, apps, or smart mirrors",
    },
    {
      icon: "/images/hub/12.png",
      title: "Real-Time Analytics",
      description: "Track usage, preferences, and performance instantly",
    },
    {
      icon: "/images/hub/13.png",
      title: "Multi-Language Support",
      description: "Adaptable for global audiences with flexible UX",
    },
  ];

  return (
    <>
      <section className="px-4 py-20 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-16 lg:flex-row">
            {/* Left Side - Content */}
            <div className="flex-1 space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-3xl border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-md">
                <span className="font-sans text-sm font-medium text-white/90">
                  AR Home
                </span>
                <span className="font-sans text-sm font-bold text-[#441525]">
                  Gate
                </span>
              </div>

              {/* Title */}
              <h2 className="font-oxanium text-4xl leading-tight font-bold tracking-tight text-white lg:text-5xl">
                Key Features
              </h2>

              {/* Features Grid */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-start space-y-4 text-start"
                  >
                    {/* Icon */}
                    <div className="relative">
                      <img
                        src={feature.icon}
                        alt={feature.title}
                        className="h-16 w-16 object-contain brightness-110 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] filter"
                      />
                      <div className="absolute inset-0 h-16 w-16 rounded-full bg-white/10 blur-xl"></div>
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="font-oxanium text-lg font-bold text-white">
                        {feature.title}
                      </h3>
                      <p className="font-montserrat text-sm leading-relaxed text-white/80">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Placeholder Visual */}
            <div className="flex flex-1 justify-center">
              <div className="relative w-full max-w-md">
                {/* Three overlapping rectangles */}
                <div className="relative">
                  {/* Largest rectangle */}
                  <div className="absolute top-0 left-0 h-48 w-64 rounded-lg border border-gray-300 bg-green-200"></div>

                  {/* Medium rectangle */}
                  <div className="absolute top-8 right-0 h-36 w-48 rounded-lg border border-gray-300 bg-green-200"></div>

                  {/* Smallest rectangle */}
                  <div className="absolute top-16 left-4 h-24 w-32 rounded-lg border border-gray-300 bg-green-200"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section Image - Full Width with Mask Fade */}
      <div className="relative w-full">
        <img
          src="/images/Features-section.png"
          alt="Features Section"
          className="h-auto w-full object-cover"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)",
            WebkitMaskComposite: "intersect",
            maskImage:
              "linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
      </div>
    </>
  );
}
