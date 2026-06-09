import React from 'react';

const Motor = () => {
  return (
    <>
      {/* 1. Hero Section (Van & Boxes) */}
      <section className="relative w-full bg-[#121315] overflow-hidden">
        {/* Removed padding and max-widths so the image can go full screen edge-to-edge */}
        <div className="w-full relative flex justify-center items-center">
          <img 
            src="/fokore4.png" // Make sure this path is correct
            alt="Fokoremovals Van and moving boxes" 
            className="w-full h-auto object-cover object-center scale-105 md:scale-110 translation-transform duration-300"
          />
        </div>

        {/* Smooth transition gradient overlaying the bottom edge of the image */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0d55d7] via-[#0d55d7]/40 to-transparent"></div>
      </section>

      {/* 2. About Us Section */}
      <section className="w-full bg-[#0d55d7] text-white py-16 md:py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-wide font-serif">
            About Us
          </h2>
          
          <p className="text-base md:text-lg text-blue-100 max-w-3xl leading-relaxed font-normal">
            At Foko Removals, we're all about making your move smooth and stress-free. 
            Whether it's a single item, full house, or office relocation — we've got you 
            covered with a friendly team, fair prices, and full insurance for peace of mind.
          </p>
          
          <div className="pt-4 flex justify-end">
            <span className="text-xs md:text-sm tracking-wider text-blue-200 font-medium italic opacity-90">
              Reliable, Fast & Timely
            </span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Motor;