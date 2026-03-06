"use client";

import GradientButton from "@/components/button/gradient-button";
import { motion } from "framer-motion";

interface ServicesAppCtaProps {
    isArabic: boolean;
}

export default function ServicesAppCta({ isArabic }: ServicesAppCtaProps) {
    return (
        <section className="relative w-full px-4 py-10 lg:px-28 lg:py-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="relative overflow-hidden rounded-[12px] border border-gray-700/50 px-8 py-16 lg:px-20 lg:py-20 text-center"
                style={{
                    background: "radial-gradient(ellipse at 30% 50%, #1a3a5c 0%, #0d1f35 40%, #0a1628 70%, #081220 100%)",
                }}
            >
                {/* Radial glow blobs */}
                <div
                    className="pointer-events-none absolute left-[-10%] top-[-20%] h-[400px] w-[400px] rounded-full opacity-40"
                    style={{
                        background: "radial-gradient(circle, #1e4d7a 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                />
                <div
                    className="pointer-events-none absolute right-[-10%] bottom-[-20%] h-[350px] w-[350px] rounded-full opacity-30"
                    style={{
                        background: "radial-gradient(circle, #0f3d5c 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                />
                <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
                    style={{
                        background: "radial-gradient(circle, #2563a8 0%, transparent 60%)",
                        filter: "blur(80px)",
                    }}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center gap-6">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
                    >
                        <span className="text-sm font-medium text-blue-300">Our</span>
                        <span className="text-sm font-semibold text-white">Services</span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-oxanium text-4xl font-bold text-white md:text-6xl"
                    >
                        {isArabic
                            ? "حول أفكارك إلى تطبيقات مؤثرة"
                            : "Transform Ideas Into Impactful Apps"}
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="max-w-[700px] text-base text-gray-300 md:text-lg"
                    >
                        {isArabic
                            ? "من الفكرة إلى الإطلاق، نحن مستعدون لتحويل رؤيتك إلى تطبيق كامل الوظائف."
                            : "From concept to launch, we're ready to turn your vision into a fully functional app."}
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className="transition-transform duration-300 hover:-translate-y-1">
                            <GradientButton variant="explore-app" width="214px">
                                {isArabic ? "تواصل معنا" : "Contact Us"}
                            </GradientButton>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}