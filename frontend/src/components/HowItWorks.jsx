import React from 'react';
import { UserPlus, ClipboardCheck, Briefcase } from 'lucide-react';

const steps = [
  {
    icon: <UserPlus className="w-6 h-6" />,
    title: "Create Profile",
    description: "Upload your resume and let our AI build your skill profile.",
    color: "bg-blue-600"
  },
  {
    icon: <ClipboardCheck className="w-6 h-6" />,
    title: "Apply & Get Assessed",
    description: "Match with jobs and clear AI-proctored skill tests.",
    color: "bg-indigo-600"
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Get Placed",
    description: "Secure your dream job with top-tier companies.",
    color: "bg-emerald-600"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-padding bg-slate-50 rounded-[40px] my-20">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h2 className="text-4xl font-heading font-extrabold text-primary">
          How it Works
        </h2>
        <p className="text-slate-600 text-lg">
          Your journey from campus to corporate in three simple steps.
        </p>
      </div>

      <div className="relative">
        {/* Horizontal Line for Desktop */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 -z-0" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className={`w-16 h-16 rounded-full ${step.color} text-white flex items-center justify-center mb-6 shadow-lg shadow-indigo-100 transition-transform group-hover:scale-110 duration-300 relative`}>
                {step.icon}
                <span className="absolute -top-2 -right-2 bg-white text-primary text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-slate-50">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">{step.title}</h3>
              <p className="text-slate-500 max-w-xs leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
