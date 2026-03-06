import React from "react";

export interface TimelineStep {
  title: string;
  subTitle: string;
  images: string[];
}

export const TimelineVisual: React.FC<{ content: TimelineStep[] }> = ({
  content = [],
}) => {
  return (
    <div className="relative h-full min-h-[664px] py-4">
      {/* Garis Vertikal (Connector Line) */}
      <div className="absolute top-0 left-1/2 h-full w-[2px] -translate-x-1/2 bg-[#4F4F4F]"></div>

      {content.map((step, index) => {
        // Tentukan posisi vertikal untuk setiap langkah (misalnya, di 1/6, 3/6, 5/6 tinggi)
        // Gunakan persentase untuk penempatan yang responsif
        const topPosition = `${(index * 2 + 1) * (100 / (content.length * 2)) - 16}%`;

        // Tentukan di mana kotak hijau harus berada (kiri atau kanan)
        const boxLeft = index % 2 === 0; // Kotak hijau di kiri untuk index genap

        return (
          <div
            key={step.title}
            className="absolute w-full"
            style={{ top: topPosition }}
          >
            {/* Dot/Titik di Garis Timeline */}
            <div className="absolute top-1/2 left-1/2 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-2 ring-white ring-offset-2 ring-offset-[#141414]"></div>

            {/* Kotak Hijau (Simulasi Visual/Ilustrasi) */}
            {/* Posisi kotak ini relatif terhadap elemen induk yang memiliki posisi 'topPosition' */}
            {index === 0 && (
              <>
                <div
                  className={`absolute -top-2 h-28 w-28 bg-green-500 md:h-40 md:w-40`}
                  style={{ left: 0 }} // Atur jarak dari garis tengah
                >
                  {/* Tambahkan beberapa kotak untuk efek multi-zone seperti di gambar */}
                  <img
                    src={step?.images[0]}
                    alt="Timeline Visual"
                    className="h-full w-full"
                  />

                  <div
                    className={`absolute size-[110px] bg-green-500`}
                    style={{
                      right: 0,
                      bottom: 0,
                      transform: "translate(48px, 17px)",
                    }}
                  >
                    <img
                      src={step?.images[1]}
                      alt="Timeline Visual"
                      className="h-full w-full"
                    />
                  </div>
                </div>
                <div
                  className={`absolute -top-2 size-[121px] bg-green-500`}
                  style={{ right: "95px" }} // Atur jarak dari garis tengah
                >
                  <img
                    src={step?.images[2]}
                    alt="Timeline Visual"
                    className="h-full w-full"
                  />
                </div>
              </>
            )}
            {index === 2 && (
              <div
                className={`absolute -top-24 h-28 w-28 bg-green-500 md:h-40 md:w-40`}
                style={{ right: 0 }} // Atur jarak dari garis tengah
              >
                {/* Tambahkan beberapa kotak untuk efek multi-zone seperti di gambar */}
                <img
                  src={step?.images[0]}
                  alt="Timeline Visual"
                  className="h-full w-full"
                />

                <div
                  className={`absolute size-[110px] bg-green-500`}
                  style={{
                    left: "-30%",
                    bottom: "-20%",
                    // transform: "translate( -24px, 48px)",
                  }}
                >
                  <img
                    src={step?.images[1]}
                    alt="Timeline Visual"
                    className="h-full w-full"
                  />
                </div>
              </div>
            )}
            {index === 2 && (
              <div
                className={`absolute -top-2 size-[121px] bg-green-500`}
                style={{ left: "24px" }} // Atur jarak dari garis tengah
              >
                <img
                  src={step.images[2]}
                  alt="Timeline Visual"
                  className="h-full w-full"
                />
              </div>
            )}

            {/* Teks Deskripsi di Sisi Kanan Garis */}
            <div
              className={`absolute top-1/2 -translate-y-1/2 p-4 text-white ${boxLeft ? "right-1/2 pr-8 text-end" : "left-1/2 pl-8"}`}
            >
              <p className="font-montserrat text-sm font-semibold">
                {step.title}
              </p>
              <p className="font-montserrat text-xs text-gray-400">
                {step.subTitle}
              </p>
            </div>

            {/* Tambahkan Teks Label untuk Dot di Garis */}
            {/* Label ini diletakkan di sisi yang berlawanan dengan Kotak Hijau */}
            {/*<div
              className={`absolute top-1/2 w-48 -translate-y-1/2 text-end text-sm font-medium whitespace-nowrap text-gray-500 ${boxLeft ? "right-[55%] pr-2" : "left-[55%] pl-2 text-start"}`}
            >
              {step.dotText}
            </div>*/}
          </div>
        );
      })}
    </div>
  );
};

export default TimelineVisual;
