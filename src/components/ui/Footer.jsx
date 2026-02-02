import { FaSlack, FaYoutube, FaLinkedinIn, FaRss } from 'react-icons/fa';
import { BsTwitterX } from 'react-icons/bs';

export const Footer = () => {
    return (
        <footer className="w-full px-6  relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }}>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">


                <div className="flex flex-col items-center mb-24">
                    <h2 className="text-2xl md:text-5xl font-black text-[#4A0E0E] mb-8 text-center">
                        Sign-up for the newsletter!
                    </h2>
                    <div className="relative w-full max-w-xl">
                        <input
                            type="email"
                            placeholder="Enter email"
                            className="w-full px-6 py-4 rounded-full border-2 border-[#FF914D] focus:outline-none text-slate-700 pr-16"
                        />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#FF914D] p-3 rounded-full text-white hover:scale-105 transition-transform">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-slate-100">

                    <div className="space-y-4">
                        <h3 className="text-xl font-black text-[#4A0E0E]">Copyright © 2023 Keploy Inc.</h3>
                        <p className="text-slate-600 leading-relaxed max-w-xs">
                            Developers experience for e2e testing. Toolkit that creates test-cases and data mocks from API calls, DB queries, etc.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-black text-[#4A0E0E]">Newsletter</h3>
                        <p className="text-slate-600 mb-4">Stay updated with our latest trends</p>
                        <div className="relative w-full">
                            <input
                                type="email"
                                placeholder="Enter email address"
                                className="w-full px-6 py-3 rounded-full border border-slate-200 focus:border-[#FF914D] focus:outline-none pr-14"
                            />
                            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#E67E5D] p-2 rounded-full text-white">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4 md:pl-12">
                        <h3 className="text-xl font-black text-[#4A0E0E]">Find us on</h3>
                        <p className="text-slate-600">Let us be social</p>
                        <div className="flex gap-4 text-[#FF914D]">
                            <a href="https://keploy.slack.com/" className="hover:scale-110 transition-transform"><FaSlack size={22} /></a>
                            <a href="https://twitter.com/Keployio" className="hover:scale-110 transition-transform"><BsTwitterX size={22} /></a>
                            <a href="https://www.youtube.com/channel/UC6OTg7F4o0WkmNtSoob34lg" className="hover:scale-110 transition-transform"><FaYoutube size={22} /></a>
                            <a href="https://www.linkedin.com/company/keploy/" className="hover:scale-110 transition-transform"><FaLinkedinIn size={22} /></a>
                            <a href="https://keploy.io/blog" className="hover:scale-110 transition-transform"><FaRss size={22} /></a>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
};