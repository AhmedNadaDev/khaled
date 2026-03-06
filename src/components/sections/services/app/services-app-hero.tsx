import { Sparkles } from "lucide-react";
import GradientButton from "@/components/button/gradient-button";
import { motion } from "framer-motion";

interface ServicesAppHeroProps {
    isArabic: boolean;
}

export default function ServicesAppHero({ isArabic }: ServicesAppHeroProps) {
    return (
        <main className="mx-4 mt-8 flex flex-col-reverse items-center gap-8 lg:mx-20 lg:mt-0 lg:flex-row lg:gap-4 lg:min-h-[85vh]">
            <div className="flex-1 space-y-6 text-center lg:space-y-8 lg:text-start lg:-mt-10">
                <div className="space-y-5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="group inline-flex items-center justify-center rounded-[30px] bg-[#1A2332] shadow-[0px_1px_2px_rgba(16,24,40,0.05),inset_0px_0px_0px_1px_rgba(16,24,40,0.18),inset_0px_-2px_0px_rgba(16,24,40,0.05)] cursor-default transition-all duration-300 hover:brightness-110 relative p-[1px] w-[280px]"
                        style={{
                            background: "linear-gradient(180deg,#0B111D 30%, #94969C 100%, #FAFAFA 50%, #94969C 100%, #61646C 100%)",
                        }}
                    >
                        <div className="flex items-center gap-2 rounded-[30px] bg-[#1A2332] px-6 py-2.5 w-full h-[40px] justify-center text-[16px]">
                            <span className="font-montserrat font-medium text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #62B5D1, #7CF79D, #F7EC6F, #F19648, #A44C58)" }}>
                                Build Applications
                            </span>
                            <span className="font-montserrat font-medium text-white tracking-wide">
                                Service
                            </span>
                        </div>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="font-oxanium text-4xl leading-tight font-bold capitalize text-white md:text-5xl lg:text-5xl lg:leading-[1.15]"
                    >
                        {isArabic
                            ? "تطوير تطبيقات ذكية وقابلة للتوسع وتتمحور حول المستخدم"
                            : "Smart, Scalable, And Usercentric App Development"}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="font-montserrat text-[18px] leading-[28px] font-medium text-white lg:max-w-[85%]"
                    >
                        {isArabic
                            ? "نصمم تطبيقات قوية لا تعمل فحسب، بل تعمل من أجلك. من الفكرة إلى النشر، نضع خارطة الطريق، ننفذ ونُسلِّم."
                            : "We craft powerful applications that don’t just work, they work for you. From idea to deployment, we put the roadmap, execute and deliver."}
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex justify-center lg:justify-start pt-4"
                >
                    <div className="transition-transform duration-300 hover:-translate-y-1">
                        <GradientButton variant="explore-app" width="214px">
                            {isArabic ? "تواصل معنا" : "Contact Us"}
                        </GradientButton>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative flex-1 w-full max-w-[709px] flex justify-center lg:justify-end group"
            >
                <div className="absolute inset-0 z-0 bg-blue-500/20 blur-[100px] rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100 mix-blend-screen pointer-events-none"></div>
                <img
                    className="relative z-10 w-full max-w-[709px] object-cover transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-2xl"
                    src="/images/services/app/app1.png"
                    alt="App Development Illustration"
                />
            </motion.div>
        </main>
    );
}
