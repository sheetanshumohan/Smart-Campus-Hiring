import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', placements: 400 },
  { month: 'Feb', placements: 600 },
  { month: 'Mar', placements: 800 },
  { month: 'Apr', placements: 1200 },
  { month: 'May', placements: 1500 },
  { month: 'Jun', placements: 2100 },
];

const Insights = () => {
  return (
    <section className="section-padding bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl font-heading font-extrabold text-primary">
            Data-Driven <span className="text-accent">Success</span>
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Gain deep insights into your campus placement trends. Our analytics engine tracks every application, interview, and offer letter in real-time.
          </p>
          <ul className="space-y-4 pt-4">
            {[
              "Real-time placement velocity tracking",
              "Skill-wise performance breakdown",
              "Company engagement metrics",
              "Automated ROI reports for colleges"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100 shadow-inner h-[400px]">
          <h4 className="text-lg font-bold text-primary mb-8 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Live Placement Growth
          </h4>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPlacements" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
              <Tooltip 
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
              />
              <Area 
                type="monotone" 
                dataKey="placements" 
                stroke="#6366F1" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPlacements)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default Insights;
