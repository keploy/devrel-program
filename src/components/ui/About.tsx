"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";


const Counter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, value, { duration: duration });
            return controls.stop;
        }
    }, [isInView, count, value, duration]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
};

export const About = () => (
    <div className="max-w-6xl w-full flex flex-col justify-center items-center text-center space-y-12 py-16">

        <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 leading-none">
                We Are Keploy
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Keploy is a functional testing toolkit for developers. As an open source organisation, we believe everything should be community-driven. We want folks to come together with us and experience what it is like to be that DevRel and learn and grow with the experience they gain! Here's the DevRel Program in Numbers
            </p>
        </div>

        <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 max-w-2xl mx-auto font-extrabold">

                <div className="flex flex-col items-center justify-center p-10 border-b border-slate-100 md:border-r">
                    <span className="text-7xl md:text-6xl font-black text-[#FF914D]">
                        <Counter value={6} />
                    </span>
                    <span className="text-slate-700 font-medium mt-2">Cohorts</span>
                </div>

                <div className="flex flex-col items-center justify-center p-10 border-b border-slate-100">
                    <span className="text-7xl md:text-6xl font-black text-[#FF914D]">
                        <Counter value={5000} />+
                    </span>
                    <span className="text-slate-700 font-medium mt-2">Applications</span>
                </div>

                <div className="flex flex-col items-center justify-center p-10 border-b border-slate-100 md:border-b-0 md:border-r">
                    <span className="text-7xl md:text-6xl font-black text-[#FF914D]">
                        <Counter value={330} />
                    </span>
                    <span className="text-slate-700 font-medium mt-2">DevRels</span>
                </div>

                <div className="flex flex-col items-center justify-center p-10">
                    <span className="text-7xl md:text-6xl font-black text-[#FF914D]">
                        <Counter value={15} />
                    </span>
                    <span className="text-slate-700 text-sm font-bold uppercase tracking-tight mt-2">Onboarded</span>
                </div>
            </div>
        </div>
    </div>

);