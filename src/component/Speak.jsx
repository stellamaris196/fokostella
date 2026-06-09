import React from 'react';

const Speak = () => {
  return (
    <>
      {/* --- Existing Hero & About sections would sit above this --- */}

      {/* 3. Contact & Service Information Section */}
      <section className="w-full bg-white text-[#121315] py-16 md:py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left Side: Content Text */}
          <div className="w-full md:w-3/5 space-y-8">
            
            {/* Main Header Group */}
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-slate-900 leading-tight">
                Speak with our experienced <br />
                team at <span className="font-semibold text-[#0d55d7]">Fokoremovals</span>
              </h2>
              <p className="text-sm md:text-base text-slate-500 font-medium tracking-wide">
                We are available 24/7, we work round the clock.
              </p>
              <p className="text-xs md:text-sm text-slate-400 font-medium tracking-wider uppercase">
                Your Request, We Answer.
              </p>
            </div>

            {/* Separator Line */}
            <div className="w-full h-px bg-slate-200 my-6"></div>

            {/* Body Copy Paragraphs */}
            <div className="space-y-6 text-slate-600 text-sm md:text-base leading-relaxed">
              <p>
                Our friendly, knowledgeable staff are here to answer your questions, 
                plan your move, and make sure everything runs smoothly. Whether you're 
                relocating your home or business, we'll guide you through every step 
                and tailor our services to your needs.
              </p>

              {/* Sub-feature 1: Exceptional Service Quality */}
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-900 text-base md:text-lg">
                  Exceptional Service Quality:
                </h3>
                <p className="text-slate-500">
                  We combine professional handling, punctual arrivals, and flexible 
                  options to deliver smooth, stress-free moves every time.
                </p>
              </div>

              {/* Sub-feature 2: Outstanding Customer Care */}
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-900 text-base md:text-lg">
                  Outstanding Customer Care:
                </h3>
                <p className="text-slate-500">
                  Our responsive, friendly team listens, advises, and keeps you 
                  updated at every stage to ensure your complete satisfaction.
                </p>
              </div>
            </div>

          </div>

          {/* Right Side: 24/7 Service Graphic Badge */}
          <div className="w-full md:w-2/5 flex justify-center items-center">
            <div className="relative max-w-sm w-full p-4">
              {/* Replace the path below with your actual local or hosted 24/7 graphic asset */}
              <img 
                src="/fokore6.png" 
                alt="24/7 Hours Service badge" 
                className="w-full h-auto object-contain animate-fade-in"
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Speak;