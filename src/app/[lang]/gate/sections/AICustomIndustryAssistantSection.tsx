"use client";

/**
 * AI Custom Industry Assistant section: video (left) + text (right).
 *
 * Video blends into the page (no box/border). For transparent-background video:
 * - Chrome/Firefox: use videoSrcWebm (WebM with VP9 alpha).
 * - Safari: use videoSrcMp4 (MP4 with HEVC alpha).
 * - Normal video: use videoSrc only.
 *
 * How to make transparent videos:
 * 1. Export with alpha from After Effects / Premiere / Final Cut (PNG sequence or ProRes 4444).
 * 2. Convert to WebM+alpha: ffmpeg -i input.mov -c:v libvpx-vp9 -pix_fmt yuva420p output.webm
 * 3. For Safari: export HEVC with alpha from Apple tools, or use a converter that supports it.
 * 4. Or use an online tool (e.g. transparent video export) that outputs WebM VP9 alpha.
 */

interface AICustomIndustryAssistantSectionProps {
  /** Primary video URL (MP4 or other). Use for normal video. */
  videoSrc?: string;
  /** WebM with alpha (VP9) for transparent video – Chrome, Firefox. */
  videoSrcWebm?: string;
  /** MP4 with HEVC alpha for transparent video – Safari. Optional if using videoSrcWebm. */
  videoSrcMp4?: string;
  locale?: string;
  dict?: Record<string, unknown>;
}

const maskStyles: React.CSSProperties = {
  WebkitMaskImage:
    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
  WebkitMaskComposite: "intersect",
  maskImage:
    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
  maskComposite: "intersect",
};
const TITLE_GRADIENT =
  "linear-gradient(90deg, #4AFF35 0%, #32FE6F 23.01%, #18FEAD 50.02%, #08FED5 70.03%, #02FEE4 80.04%)";

export default function AICustomIndustryAssistantSection({
  videoSrc,
  videoSrcWebm,
  videoSrcMp4,
  locale,
}: AICustomIndustryAssistantSectionProps) {
  const isRTL = locale === "ar";
  const hasVideo = videoSrc || videoSrcWebm || videoSrcMp4;
  const hasTransparentSources = videoSrcWebm || videoSrcMp4;

  const title =
    locale === "en"
      ? "AI Custom Industry Assistant"
      : "مساعد صناعي مخصص بالذكاء الاصطناعي";
  const description =
    locale === "en"
      ? "Beyond beauty, our AI can be fully trained to serve any industry — from fashion, jewelry, and luxury retail to medical care, banking, hospitality, and more. With customizable knowledge bases, conversational flows, and multilingual capabilities, it adapts seamlessly to your brand's tone and business needs."
      : "بعد التجميل، يمكن تدريب ذكائنا الاصطناعي بالكامل لخدمة أي صناعة — من الأزياء والمجوهرات والبيع الفاخر إلى الرعاية الطبية والخدمات المصرفية والضيافة وغيرها. مع قواعد معرفية قابلة للتخصيص وتدفقات محادثة وقدرات متعددة اللغات، يتكيف بسلاسة مع لهجة علامتك التجارية واحتياجات عملك.";

  return (
    <section className="bg-black py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div
          className={`flex flex-col gap-10 lg:flex-row-reverse lg:items-stretch lg:gap-0 ${isRTL ? "lg:flex-row-reverse" : ""}`}
        >
          <div
            className={`min-h-[280px] w-full flex-1 lg:max-w-[55%] lg:shrink-0 ${isRTL ? "lg:-me-8" : "lg:-ms-8"}`}
          >
            {hasVideo ? (
              <video
                src={hasTransparentSources ? undefined : videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-contain object-left"
                style={maskStyles}
              />
            ) : (
              <div className="flex h-full min-h-[280px] w-full items-center justify-center border border-dashed border-white/20 text-white/40">
                Video source will be added here
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <h2 className="font-oxanium relative mb-6 inline-block w-fit text-[2rem] leading-tight font-bold tracking-[-0.02em] capitalize sm:text-3xl lg:text-5xl">
              <span
                className="absolute top-0 left-0 z-0"
                aria-hidden
                style={{
                  background: TITLE_GRADIENT,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "blur(24px)",
                  opacity: 0.95,
                  transform: "scale(1.08)",
                }}
              >
                {title}
              </span>
              {/* Letters: gradient fill + 1px white border on the letters */}
              <span
                className="relative z-10"
                style={{
                  background: TITLE_GRADIENT,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  WebkitTextStroke: "1px #FFFFFF",
                  paintOrder: "stroke fill",
                }}
              >
                {title}
              </span>
            </h2>
            <p
              className={`font-montserrat text-base leading-relaxed text-white/70 sm:text-lg ${isRTL ? "text-right" : "text-left"}`}
            >
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
