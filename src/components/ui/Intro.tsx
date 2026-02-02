import React from 'react'

export const Intro = () => {
    return (
        <div className="max-w-4xl w-full flex flex-col justify-center items-center text-center space-y-8">

            {/* Page 2*/}
            <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900">
                    We Are Keploy
                </h1>
                <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Keploy is a functional testing toolkit for developers. As an open source organisation, we believe everything should be community-driven. We want folks to come together with us and experience what it is like to be that DevRel and learn and grow with the experience they gain! Here's the DevRel Program in Numbers
                </p>
            </div>s

            {/* Buttons Section */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <button className="px-8 py-4 keploy-color  text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-blue-200">
                    APPLY NOW
                </button>
                <button className="px-8 py-4 bg-white border-2 border-slate-200 hover:keploy-color text-slate-700 font-bold rounded-xl transition-all">
                    KNOW MORE
                </button>
            </div>

          

        </div>
    )
}
