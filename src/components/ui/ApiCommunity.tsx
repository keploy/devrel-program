import Image from "next/image";
import { BsTwitterX } from "react-icons/bs";
import { FaSlack, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { GrBlog } from "react-icons/gr";

export const ApiCommunity = () => {
    return (
        <section className="max-w-7xl w-full mx-auto flex flex-col justify-center items-center text-center px-6 py-20">

            <div className="mb-16">
                <h2 className="text-5xl font-black text-slate-900 max-w-4xl mx-auto">
                    Join Our API Community Today!
                </h2>
            </div>

            <div className="w-full flex flex-col md:flex-row shadow-2xl my-20 min-h-150">

                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col items-center justify-center text-center space-y-10">
                    <p className="text-black font-bold tracking-[0.2em] uppercase text-xs opacity-80">
                        Get Involved In The Community Today!
                    </p>

                    <div className="relative w-full max-w-lg border border-white/10 shadow-2xl">
                        <Image
                            src="/images/slack.png"
                            width={800}
                            height={500}
                            alt="Community-image"
                            className="w-full h-auto object-cover"
                        />
                    </div>

                    <a href="https://keploy.slack.com/" className="px-10 py-4 bg-[#FF914D] text-white font-black uppercase tracking-widest transition-all hover:scale-105 hover:brightness-110 active:scale-95 shadow-xl shadow-black/20 inline-block">
                        Join Slack
                    </a>
                </div>

                <div className="w-full md:w-1/2 bg-[#FF914D] p-10 md:p-16 flex flex-col justify-center items-start text-left">
                    <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-12">
                        Meet students, mentors and educators around the world excited about APIs and technology!!
                    </h2>

                    <div className="flex flex-wrap gap-4">
                        {[
                            { href: "https://keploy.slack.com/", icon: <FaSlack /> },
                            { href: "https://twitter.com/Keployio", icon: <BsTwitterX /> },
                            { href: "https://www.youtube.com/channel/UC6OTg7F4o0WkmNtSoob34lg", icon: <FaYoutube /> },
                            { href: "https://www.linkedin.com/company/keploy/", icon: <FaLinkedinIn /> },
                            { href: "https://keploy.io/blog", icon: <GrBlog /> },
                        ].map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center w-12 h-12 border-2 border-white/40 text-white transition-all duration-300 hover:bg-white hover:text-[#FF914D] transform hover:-translate-y-1"
                            >
                                <span className="text-xl">
                                    {social.icon}
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};