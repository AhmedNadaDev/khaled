"use client";

import { motion, type Variants, type Transition } from "framer-motion";

interface ServicesAppProcessProps {
    isArabic: boolean;
}

export default function ServicesAppProcess({ isArabic }: ServicesAppProcessProps) {
    const steps = [
        {
            number: "01",
            title: isArabic ? "الاكتشاف والاستراتيجية" : "Discovery & Strategy",
            description: isArabic
                ? "تحديد الأهداف والميزات والجمهور المستهدف."
                : "Define the gameplay, target audience, and platform strategy",
            imgSrc: "/images/services/app/Process1.png",
            isEven: false,
        },
        {
            number: "02",
            title: isArabic ? "التصميم والنمذجة" : "Design & Prototyping",
            description: isArabic
                ? "تصميم واجهات المستخدم وبناء نماذج تفاعلية للتطبيق."
                : "Create stunning, functional design mockups",
            imgSrc: "/images/services/app/Process2.png",
            isEven: true,
        },
        {
            number: "03",
            title: isArabic ? "التطوير" : "Development",
            description: isArabic
                ? "البناء باستخدام أحدث التقنيات للأداء العالي والاستقرار."
                : "Build with the latest technologies for stability and performance",
            imgSrc: "/images/services/app/Process3.png",
            isEven: false,
        },
        {
            number: "04",
            title: isArabic ? "الاختبار والتحسين" : "Testing & Optimization",
            description: isArabic
                ? "تأكد من الأداء الخالي من الأخطاء على جميع الأجهزة."
                : "Ensure flawless functionality across all devices and browsers",
            imgSrc: "/images/services/app/Process4.png",
            isEven: true,
        },
        {
            number: "05",
            title: isArabic ? "التخطيط والإطلاق" : "Concept & Planning",
            description: isArabic
                ? "انطلق بثقة واستمر في التحسين بمرور الوقت."
                : "Go live with confidence and keep improving over time",
            imgSrc: "/images/services/app/Process5.png",
            isEven: false,
        },
    ];

    const itemTransition: Transition = { duration: 0.6, ease: "easeOut" };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: itemTransition as Transition,
        },
    };

    return (
        <section className="relative w-full overflow-hidden bg-[#0B111D] py-20 lg:py-32">
            {/* Starfield background */}
            <div className="absolute inset-0 z-0 bg-[url('/images/services/app/stars-bg.png')] bg-cover bg-center bg-no-repeat opacity-50 pointer-events-none mix-blend-screen" />

            <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-20 font-oxanium text-3xl font-semibold capitalize text-center text-white md:text-5xl"
                >
                    {isArabic ? "عملية تطوير تطبيقاتنا" : "Our Web Development Process"}
                </motion.h2>

                {/* Cards Row */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-2 xl:gap-4"
                    dir={isArabic ? "rtl" : "ltr"}
                >
                    {steps.map((step, idx) => (
                        <motion.div
                            variants={itemVariants}
                            key={idx}
                            className="relative flex flex-col items-center"
                            style={{
                                width: 290,
                                marginTop: step.isEven ? 120 : 0,
                            }}
                        >

                            {/* ODD: Image first, then text */}
                            {!step.isEven && (
                                <>
                                    <img
                                        src={step.imgSrc}
                                        alt={step.title}
                                        className="object-contain"
                                        style={{ width: 171, height: 405 }}
                                    />
                                    <div className="flex flex-col items-center pt-5" style={{ width: 270, gap: 4 }}>
                                        <span className="font-oxanium text-[58px] font-bold text-white leading-none">
                                            {step.number}
                                        </span>
                                        <h3 className="font-oxanium text-[24px] font-bold text-white text-center leading-[1.2] capitalize">
                                            {step.title}
                                        </h3>
                                        <p className="text-[13px] text-gray-100 text-center font-montserrat leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </>
                            )}

                            {/* EVEN: Text first, then image */}
                            {step.isEven && (
                                <>
                                    <div className="flex flex-col items-center pb-5" style={{ width: 290, gap: 4 }}>
                                        <span className="font-oxanium text-[58px] font-bold text-white leading-none">
                                            {step.number}
                                        </span>
                                        <h3 className="font-oxanium text-[24px] font-bold text-white text-center leading-[1.2] capitalize">
                                            {step.title}
                                        </h3>
                                        <p className="text-[13px] text-gray-100 text-center font-montserrat leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                    <img
                                        src={step.imgSrc}
                                        alt={step.title}
                                        className="object-contain"
                                        style={{ width: 171, height: 405 }}
                                    />
                                </>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}