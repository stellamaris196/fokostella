import React from 'react'

const Conts = () => {
  return (
      <section
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/fokore1.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen pt-32 flex items-center justify-between">

        {/* Left Side */}
        <div className="text-white max-w-xl">
          <p className="font-semibold mb-4">
            Trusted By 100+
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            <span className="text-blue-500">
              Foko Removals
            </span>{" "}
            – Your Move, Our Mission
          </h1>

          <p className="mt-4 text-xl text-gray-200">
            Reliable man & van and removal services.
            Based in Loughborough, serving across the UK.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <span>📞</span>
              <span>07920021955</span>
            </div>

            <div className="flex items-center gap-3">
              <span>✉️</span>
              <span>info@fokoremovals.co.uk</span>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="hidden md:block">
          <div className="w-[420px] backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 text-white shadow-2xl">

            <h2 className="text-2xl font-bold text-center mb-8">
              Client Contact Form
            </h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-transparent border-b border-white/50 outline-none py-2"
              />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent border-b border-white/50 outline-none py-2"
              />

              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full bg-transparent border-b border-white/50 outline-none py-2"
              />

              <input
                type="text"
                placeholder="Enter your address"
                className="w-full bg-transparent border-b border-white/50 outline-none py-2"
              />

              <textarea
                rows="3"
                placeholder="Message"
                className="w-full bg-transparent border-b border-white/50 outline-none py-2"
              ></textarea>

              <button
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold"
              >
                Send Message
              </button>
            </form>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Conts