import React from 'react'

const offers = [
  {
    id: 1,
    title: "House Removals",
    description: "Trusted experts in home and office furniture collection and timely delivery.",
    image: "/fokore1.png"
  },
  {
    id: 2,
    title: "Office Relocation",
    description: "Seamless moves that minimize downtime and keep your business running smoothly.",
    image: "/fokore2.png"
  },
  {
    id: 3,
    title: "Man & Van Services",
    description: "Flexible transport solutions for small or large moves at short notice.",
    image: "/fokore3.png"
  }
];

const Offers = () => {
  return (
    <section className="bg-white py-16 px-4 max-w-7xl mx-auto font-sans">
      
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What we offer at <span className="text-blue-600">Fokoremovals</span>
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            Trusted experts in home and office removals, furniture collection and timely delivery.
          </p>
        </div>
        
        <div className="max-w-xs md:text-right border-l-4 md:border-l-0 md:border-r-4 border-blue-600 pl-4 md:pl-0 md:pr-4 py-1">
          <p className="text-slate-500 text-sm italic">
            More than 100 Homes, offices, companies have used our services during the years.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {offers.map((service) => (
          <div 
            key={service.id} 
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-slate-100"
          >
            {/* Image Container with Hover Zoom Effect */}
            <div className="h-64 overflow-hidden relative">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>

            {/* Content Area */}
            <div className="p-6 flex-grow flex flex-col">
              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA Button */}
      <div className="flex justify-end">
        <a 
          href="#all-services" 
          className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 text-sm shadow-sm hover:shadow-md"
        >
          See All What We Offer
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2} 
            stroke="currentColor" 
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>

    </section>
  );
};

export default Offers;