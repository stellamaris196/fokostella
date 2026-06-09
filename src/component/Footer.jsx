import React from 'react';

const Footer = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <footer className="bg-slate-100 font-sans">
      {/* Main Footer Content Container */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* Left Side: Contact Information */}
        <div className="space-y-8 md:pt-12">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border-4 border-blue-500 flex items-center justify-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            </div>
            <span className="text-xl font-bold tracking-wider text-slate-800">
              FOKOREMOVALS
            </span>
          </div>

          {/* Contact Details List */}
          <div className="space-y-6 text-slate-600">
            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.622s.493-1.183 1.624-1.183h2.158c.456 0 .855.299.982.736l.73 2.508a1 1 0 01-.32 1.054l-1.393 1.045a16.035 16.035 0 006.565 6.565l1.045-1.393a1 1 0 011.054-.32l2.508.73c.437.127.736.526.736.982v2.158c0 1.131-1.183 1.624-1.183 1.624.013 0-.112.01-.299.01H15.75c-7.594 0-13.75-6.156-13.75-13.75 0-.187.01-.312.01-.299z" />
                </svg>
              </div>
              <span className="font-medium">07920021955</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5A2.25 2.25 0 012.25 17.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <span className="font-medium">info@fokoremovals.co.uk</span>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25A7.5 7.5 0 1119.5 10.5z" />
                </svg>
              </div>
              <div className="font-medium leading-relaxed">
                <p>29 Middle Avenue,</p>
                <p>Loughborough</p>
                <p>LE11 5HZ</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Free Quote / Contact Form Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-slate-800 mb-1">Get a Free Quote Today</h3>
            <p className="text-blue-600 font-medium text-sm">Ready to move?</p>
            <div className="mt-4 inline-block bg-slate-50 text-slate-700 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase border border-slate-200">
              Client Contact Form
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Name</label>
              <input 
                type="text" 
                placeholder="Enter your name" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50"
              />
            </div>

            {/* Phone Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
              <input 
                type="tel" 
                placeholder="Enter your phone number" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50"
              />
            </div>

            {/* Address Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Address</label>
              <input 
                type="text" 
                placeholder="Enter your address" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50"
              />
            </div>

            {/* Message Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Message</label>
              <textarea 
                rows="3" 
                placeholder="Type your message..." 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 shadow-sm shadow-blue-200 text-sm"
            >
              Submit
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-slate-900 text-slate-400 py-4 px-6 text-center text-xs border-t border-slate-800">
        <p>&copy; {new Date().getFullYear()} FOKOREMOVALS Technology. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;