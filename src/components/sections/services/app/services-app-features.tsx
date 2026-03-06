import { motion } from "framer-motion";

interface ServicesAppFeaturesProps {
    isArabic: boolean;
}

export default function ServicesAppFeatures({ isArabic }: ServicesAppFeaturesProps) {
    const features = [
        {
            number: "01",
            title: isArabic ? "حلول مخصصة وقابلة للتوسع" : "Tailored & Scalable Solutions",
            description: isArabic
                ? "نبني تطبيقات مخصصة لتناسب أعمالك، متكيفة وتنمو مع مؤسستك."
                : "Custom apps built to fit your business needs today and expand as you grow.",
        },
        {
            number: "02",
            title: isArabic ? "تكامل سلس عبر المنصات المتعددة" : "Cross-Platform & Seamless Integration",
            description: isArabic
                ? "نبني ميزات قوية على iOS و Android والويب لضمان جدول زمني سريع وعائد استثمار عالٍ."
                : "One build that runs on iOS, Android, web, and more, while connecting smoothly to your systems and tools.",
        },
        {
            number: "03",
            title: isArabic ? "أداء عالي، أمان، وتجربة مستخدم" : "High Performance, Security & UX",
            description: isArabic
                ? "تطبيقات سريعة ومستقرة وآمنة مع واجهات بديهية يحبها ويثق بها المستخدمون."
                : "Fast, stable, and secure apps with intuitive interfaces that keep users engaged.",
        },
        {
            number: "04",
            title: isArabic ? "صيانة وتحديثات مستمرة" : "Ongoing Maintenance & Updates",
            description: isArabic
                ? "دعم مستمر بعد الإطلاق، أداء مُستدام ودعم تقني."
                : "Stay ahead with continuous improvements and support.",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: isArabic ? -30 : 30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
    };

    return (
        <section className="relative w-full overflow-hidden lg:min-h-[890px] flex items-center py-16 lg:py-0">
            <div className="flex flex-col lg:flex-row w-full items-center gap-12 lg:gap-0 lg:ml-auto lg:mr-auto 2xl:max-w-[1600px] pl-4 pr-4 lg:pl-0 lg:pr-10 xl:pr-20">
                {/* Left Image (Stretches to Edge) */}
                <motion.div
                    initial={{ opacity: 0, x: isArabic ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className={`w-full lg:w-[40vw] max-w-[500px] lg:max-w-none 2xl:w-[403px] h-[350px] sm:h-[450px] lg:h-[775px] shrink-0 relative z-0 overflow-hidden shadow-2xl ${isArabic ? "lg:rounded-l-[40px] ml-auto lg:ml-0" : "lg:rounded-r-[40px] mr-auto lg:mr-0"
                        }`}
                >
                    <img
                        src="/images/services/app/app22.png"
                        alt="App Features"
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = '/images/services/app/img2.png';
                        }}
                    />
                </motion.div>

                {/* Right Content */}
                <div className={`flex-1 z-10 relative flex flex-col w-full max-w-[1000px] mx-auto ${isArabic ? "lg:mr-[-50px] xl:mr-[-70px]" : "lg:ml-[-50px] xl:ml-[-70px]"}`}>
                    <div className={`mb-10 lg:mb-16 ${isArabic ? "lg:mr-[100px] xl:mr-[132px]" : "lg:ml-[100px] xl:ml-[132px]"}`}>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="font-oxanium text-3xl font-semibold capitalize text-white md:text-5xl lg:text-[44px] leading-tight"
                        >
                            {isArabic ? "لماذا تبني تطبيقاتك معنا؟" : "Why Build Applications With Us?"}
                        </motion.h2>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="flex flex-col gap-8 lg:gap-[69px]"
                        dir={isArabic ? "rtl" : "ltr"}
                    >
                        {features.map((feature, idx) => (
                            <motion.div variants={itemVariants} key={idx} className="group flex items-center">
                                {/* Desktop Number Circle */}
                                <div className="hidden lg:flex w-[100px] h-[100px] shrink-0 rounded-full bg-[#0C111D] items-center justify-center relative shadow-[0px_4px_20px_rgba(0,0,0,0.4)]">
                                    <div className="w-[52px] h-[52px] rounded-full bg-[#1875FF] flex items-center justify-center text-white font-bold text-xl drop-shadow-[0_0_10px_rgba(24,117,255,0.6)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#4ba3f4]">
                                        {feature.number}
                                    </div>
                                </div>

                                {/* Mobile Number Circle */}
                                <div className="flex lg:hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1875FF] text-white font-bold text-lg transition-all duration-300 drop-shadow-[0_0_10px_rgba(24,117,255,0.6)] group-hover:scale-110">
                                    {feature.number}
                                </div>

                                {/* Text Content */}
                                <div className={`flex-1 max-w-[600px] transition-transform duration-300 ${isArabic ? "mr-5 lg:mr-10 group-hover:-translate-x-2" : "ml-5 lg:ml-10 group-hover:translate-x-2"}`}>
                                    <h3 className="text-xl lg:text-[22px] font-bold text-white mb-2 transition-colors duration-300 group-hover:text-[#4DF4FF]">
                                        {feature.title}
                                    </h3>
                                    <p className="text-[14px] lg:text-[16px] text-[#A6A2A2] font-montserrat font-medium leading-[1.6] transition-colors duration-300 group-hover:text-[#e0dddd]">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
