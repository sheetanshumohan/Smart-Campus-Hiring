import React from 'react';
import { Link } from 'react-router-dom';

const CTABanner = () => {
  return (
    <section className="section-padding">
      <div className="relative bg-accent rounded-[32px] overflow-hidden p-12 md:p-20 text-center space-y-8">
        {/* Background decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
        
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-white relative z-10">
          Ready to transform your <br className="hidden md:block" /> campus hiring?
        </h2>
        <p className="text-indigo-100 text-lg max-w-xl mx-auto relative z-10">
          Join 500+ top institutions and companies already using CampusHire to bridge the gap between talent and opportunity.
        </p>
        <div className="pt-4 relative z-10">
          <Link to="/register" className="inline-block px-10 py-5 bg-white text-accent font-bold text-lg rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Get Started Free
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
