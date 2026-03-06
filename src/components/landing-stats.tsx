import Link from "next/link";

export function LandingStats() {
  return (
     <section className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Main Image */}
          <div className="relative">
            <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 relative overflow-hidden h-96 lg:h-[500px]">
              {/* Main showcase image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')`
                }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>

              <div className="relative z-10 h-full flex items-end">
                <div className="text-white">
                  <Link
                    href="/vto-tech-gate"
                    className="text-white font-bold text-xl hover:text-gray-200 transition-colors block mb-2"
                  >
                    VTO Tech Gate
                  </Link>
                  <p className="text-gray-300 text-sm">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Lip Shade VTO", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
              { label: "Eye Makeup VTO", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
              { label: "Foundation Tech Gate", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
              { label: "VTO Tech Gate", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" }
            ].map((item, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden h-48 bg-gradient-to-br from-slate-200 to-slate-300 group hover:scale-105 transition-transform duration-300"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-300"
                  style={{
                    backgroundImage: `url('${item.image}')`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-sm font-semibold">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
