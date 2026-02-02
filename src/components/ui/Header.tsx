"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ease-in-out px-10 py-5 md:px-6 md:py-1 ${isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-md  "
          : "bg-transparent"
        }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Image
            src="/images/keploy-logo.png"
            width={100}
            height={30}
            alt="Keploy Logo"
            className="object-contain"
            priority
          />
        </div>
        <button
          className={`p-2 transition-all active:scale-95 ${isScrolled ? "text-slate-900" : "text-slate-700"
            }`}
          aria-label="GitHub"
        >
          <FaGithub className="text-3xl" />
        </button>
      </nav>
    </header>
  );
};

export default Header;