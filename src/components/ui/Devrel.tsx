"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import Image from "next/image";

export const Devrel = () => (

    < div className="max-w-7xl w-full flex flex-col justify-center items-center text-center space-y-4" >
        <div className="space-y-4">
            <h2 className="text-5xl  text-[#6f0a0d] max-w-2xl mx-auto leading-relaxed font-bold p-4 border-b border-black/10">
                Wanna know what it is like to be a DevRel?          </h2>
        </div>
        <div className="w-full py-20 ">
            <div className="max-w-7xl  grid grid-cols-1 md:grid-cols-3 gap-8">

                <div className="flex flex-col items-center text-center ">
                    <div className="mb-6 overflow-hidden rounded-2xl">
                        <Image src="/images/learn.gif" width={180} height={180} alt="Learn" className="object-contain" />
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">Learn</h4>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        Learn the day-to-day tasks of a DevRel
                    </p>
                </div>

                <div className="flex flex-col items-center text-center p-8 ">
                    <div className="mb-6 overflow-hidden rounded-2xl">
                        <Image src="/images/content.gif" width={180} height={180} alt="Content" className="object-contain" />
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">Make Content</h4>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        Learn to write and make Technical content (2nd most important task of being a DevRel)
                    </p>
                </div>

                <div className="flex flex-col items-center text-center  ">
                    <div className="mb-6 overflow-hidden rounded-2xl">
                        <Image src="/images/grow.gif" width={180} height={180} alt="Grow" className="object-contain" />
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">Grow</h4>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        If a DevRel person is an actor, the community is their stage. Learn to grow with the community
                    </p>
                </div>
            </div>
        </div>
    </div >

);