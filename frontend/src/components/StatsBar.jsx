import React from 'react';

const StatsBar = () => {
  const stats = [
    { label: 'Companies Hiring', value: '500+', color: 'text-white' },
    { label: 'Students Placed', value: '10,000+', color: 'text-white' },
    { label: 'Avg Package', value: '8.5 LPA', color: 'text-white' },
    { label: 'Success Rate', value: '95%', color: 'text-white' },
  ];

  return (
    <div className="w-full bg-primary py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`flex flex-col items-center text-center lg:border-r last:border-r-0 border-slate-700/50 px-4 transition-all duration-500 hover:scale-105`}
            >
              <h3 className={`text-4xl lg:text-5xl font-heading font-extrabold mb-2 ${stat.color}`}>
                {stat.value}
              </h3>
              <p className="text-slate-400 font-medium tracking-wide uppercase text-xs lg:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
