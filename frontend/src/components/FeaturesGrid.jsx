import React from 'react';
import { 
  FileSearch, 
  BarChart3, 
  Mic2, 
  Code2, 
  ShieldCheck, 
  LineChart 
} from 'lucide-react';

const features = [
  {
    icon: <FileSearch className="w-8 h-8" />,
    title: "AI Resume Matching",
    description: "Smart JD-to-resume scoring to identify the best candidates instantly.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Skill Gap Analyzer",
    description: "Personalized insights to know exactly what you're missing for your dream role.",
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    icon: <Mic2 className="w-8 h-8" />,
    title: "Mock Interview AI",
    description: "Practice with an AI interviewer and get real-time feedback on your performance.",
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    title: "Live Coding Rounds",
    description: "Real-time collaborative IDE for seamless technical assessments.",
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Anti-Cheat System",
    description: "AI-proctored assessments to ensure integrity and fair play.",
    color: "bg-orange-50 text-orange-600"
  },
  {
    icon: <LineChart className="w-8 h-8" />,
    title: "Placement Analytics",
    description: "Data-driven decisions for colleges to optimize recruitment outcomes.",
    color: "bg-rose-50 text-rose-600"
  }
];

const FeaturesGrid = () => {
  return (
    <section id="features" className="section-padding">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h2 className="text-4xl font-heading font-extrabold text-primary">
          Everything you need to <span className="text-accent">Scale Hiring</span>
        </h2>
        <p className="text-slate-600 text-lg">
          Our comprehensive suite of AI tools streamlines the entire campus recruitment lifecycle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="p-8 rounded-card border border-slate-100 bg-white shadow-sm card-hover group"
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300 ${feature.color}`}>
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
            <p className="text-slate-500 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesGrid;
