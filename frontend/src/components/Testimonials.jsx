import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "CampusHire helped me identify my skill gaps and practice with the AI mock interviews. I landed a job at my dream tech company with a 15 LPA package!",
    author: "Rahul Sharma",
    role: "Software Engineering Intern",
    college: "IIT Delhi"
  },
  {
    quote: "The AI-driven resume matching is a game-changer. We reduced our screening time by 70% and found candidates who were a perfect technical fit.",
    author: "Sarah Thompson",
    role: "Head of Talent Acquisition",
    college: "Microsoft"
  },
  {
    quote: "Managing campus placements used to be a nightmare. Now, with CampusHire's analytics and automated assessments, our success rate has jumped to 95%.",
    author: "Dr. Amit Varma",
    role: "Training & Placement Officer",
    college: "NIT Trichy"
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-white border border-slate-100 rounded-[32px] p-8 md:p-16 shadow-2xl shadow-indigo-100/50">
          <div className="absolute top-10 left-10 text-indigo-100 -z-0">
            <Quote size={80} fill="currentColor" />
          </div>
          
          <div className="relative z-10">
            <div className="min-h-[200px] flex items-center justify-center">
              <p className="text-2xl md:text-3xl font-medium text-slate-700 italic text-center leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-500" key={activeIndex}>
                "{testimonials[activeIndex].quote}"
              </p>
            </div>
            
            <div className="mt-12 flex flex-col items-center text-center space-y-2">
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-accent font-bold text-xl mb-2">
                {testimonials[activeIndex].author[0]}
              </div>
              <h4 className="text-xl font-bold text-primary">{testimonials[activeIndex].author}</h4>
              <p className="text-slate-500 font-medium">{testimonials[activeIndex].role} @ {testimonials[activeIndex].college}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-12">
            <button 
              onClick={prev}
              className="p-3 rounded-full border border-slate-200 text-slate-400 hover:text-accent hover:border-accent transition-all"
            >
              <ChevronLeft />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-accent w-6' : 'bg-slate-200'}`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="p-3 rounded-full border border-slate-200 text-slate-400 hover:text-accent hover:border-accent transition-all"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
