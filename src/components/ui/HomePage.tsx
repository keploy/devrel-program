"use client";
import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { BsTwitterX } from "react-icons/bs";
import { FaSlack } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { GrBlog } from "react-icons/gr";

export const HomePage = () => (

  <div className="max-w-7xl w-full flex flex-col justify-center items-center text-center space-y-5 md:mt-5 lg:mt-5 mt-28">
    <div className=''>
      <div className="space-y-4 m-5">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 sm:p-5 md:p-2">
          Keploy <span className="text-[#FF914D]">DevRel</span> Program
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed ">
          Step into the world of Developer Relations. Experience a month in the life of a DevRel and build your personal brand while contributing to open source.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 w-full sm:w-auto">
        <button className="px-10 py-4 bg-[#FF914D] text-white font-bold rounded-xl transition-all hover:brightness-110 active:scale-95 shadow-lg shadow-orange-100">
          APPLY NOW
        </button>
        <button className="px-10 py-4 bg-white border-2 border-slate-200 hover:border-[#FF914D] text-slate-700 font-bold rounded-xl transition-all">
          KNOW MORE
        </button>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {[
          { href: "https://keploy.slack.com/", icon: <FaSlack />, color: "hover:text-blue-500 hover:border-blue-500" },
          { href: "https://twitter.com/Keployio", icon: <BsTwitterX />, color: "hover:text-black hover:border-black" },
          { href: "https://www.youtube.com/channel/UC6OTg7F4o0WkmNtSoob34lg", icon: <FaYoutube />, color: "hover:text-red-600 hover:border-red-600" },
          { href: "https://www.linkedin.com/company/keploy/", icon: <FaLinkedinIn />, color: "hover:text-blue-700 hover:border-blue-700" },
          { href: "https://keploy.io/blog", icon: <GrBlog />, color: "hover:text-orange-500 hover:border-orange-500" },
        ].map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`
        flex items-center justify-center 
        w-12 h-12 
        rounded-full border-2 border-slate-200 
        text-slate-400 transition-all duration-300 
        hover:shadow-lg transform hover:-translate-y-1
        ${social.color}
      `}
          >
            <span className="text-xl">
              {social.icon}
            </span>
          </a>
        ))}
      </div>
    </div>
  </div>
);