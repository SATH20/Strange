"use client";

import React from "react";
import { WavyBackground } from "@/components/ui/wavy-background";
const Hero = () => {
  return (
    <>
      {/* MAIN HERO SECTION */}
      <section className="relative pt-32 lg:pt-24 overflow-hidden bg-white">

        {/* BACKGROUND SOFT LIGHTS */}
        <div className="pointer-events-none absolute inset-0">
          <span className="absolute -left-10 top-32 w-40 h-40 bg-indigo-400/40 blur-3xl rounded-full"></span>
          <span className="absolute right-0 bottom-20 w-40 h-40 bg-purple-500/40 blur-3xl rounded-full"></span>
          <span className="absolute left-1/2 -top-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full -translate-x-1/2"></span>
        </div>

        <div className="mx-auto w-full lg:max-w-7xl px-6 flex flex-col lg:flex-row gap-12 relative z-10">

          {/* LEFT CONTENT */}
          <div className="relative flex flex-col items-center text-center lg:text-left
               lg:items-start lg:flex-1 lg:w-1/2 max-w-3xl mx-auto lg:mx-0">

            {/* STRANGE TITLE WITH WAVY ANIMATED BACKGROUND */}
            <div className="w-full flex justify-center lg:justify-start mb-10">
              <div className="w-[300px] h-[140px] relative">
                <WavyBackground
                  className="flex items-center justify-center text-5xl font-extrabold tracking-widest text-white drop-shadow-2xl"
                  containerClassName="rounded-2xl overflow-hidden"
                  backgroundFill="rgba(0,0,0,0.2)"
                  blur={18}
                  speed="slow"
                  waveOpacity={0.45}
                  waveWidth={45}
                  colors={[
                    "#6366F1", // Indigo
                    "#8B5CF6", // Purple
                    "#EC4899", // Pink
                    "#06B6D4", // Cyan
                    "#3B82F6", // Blue
                  ]}
                >
                  STRANGE
                </WavyBackground>
              </div>
            </div>

            {/* MAIN HEADING */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Digital{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 via-blue-600 to-green-600">
                Twin
              </span>{" "}
              That Helps You Connect
            </h1>

            {/* DESCRIPTION TEXT */}
            <p className="mt-6 text-gray-700 text-lg leading-relaxed max-w-xl">
              The future of social interaction.  
              Create a digital twin that understands your intentions,  
              connects with the right people,  
              and builds meaningful relationships for you — effortlessly.
            </p>

            {/* JOIN FORM */}
            <div className="mt-10 w-full flex max-w-md mx-auto lg:mx-0">
              <form
                className="py-1 pl-6 pr-1 w-full flex gap-3 items-center border bg-gray-100 border-gray-200 
                  rounded-full shadow-lg focus-within:bg-white focus-within:border-indigo-500/80 transition duration-300"
              >
                {/* ICON */}
                <span className="pr-2 border-r border-gray-200 text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={20}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 9v.906a2.25 2.25 0 01-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 001.183 1.981l6.478 3.488m8.839 2.51l-4.66-2.51m0 0l-1.023-.55a2.25 2.25 0 00-2.134 0l-1.022.55m0 0l-4.661 2.51m16.5 1.615a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V8.844a2.25 2.25 0 011.183-1.98l7.5-4.04a2.25 2.25 0 012.134 0l7.5 4.04a2.25 2.25 0 011.183 1.98V19.5z"
                    />
                  </svg>
                </span>

                {/* EMAIL INPUT */}
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full py-3 outline-none bg-transparent placeholder-gray-500"
                />

                {/* JOIN BUTTON (gradient) */}
                <button
                  type="submit"
                  className="flex items-center justify-center px-6 h-12 rounded-full text-white 
                    bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-purple-500 hover:to-indigo-500 
                    transition-all font-semibold"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex flex-1 lg:w-1/2 relative lg:max-w-none max-w-3xl mx-auto">
            <div className="relative w-full h-full">

              {/* IMAGE GRADIENT OVERLAY FOR DEPTH */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl pointer-events-none"></div>

              {/* MAIN IMAGE */}
              <img
                src="https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43"
                alt="Hero"
                className="lg:absolute lg:w-full lg:h-full rounded-3xl object-cover shadow-2xl 
                  lg:max-h-none max-h-96 transform transition duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Hero;
