import React from 'react';

export default function Projects({ projects }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Featured Project</h3>
      {projects.map((item, idx) => (
        <div key={idx} className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-lg space-y-2">
          <div className="flex justify-between items-start">
            <h4 className="text-white font-semibold text-sm md:text-base">{item.title}</h4>
            <span className="text-xs text-zinc-500 whitespace-nowrap ml-2">{item.period}</span>
          </div>
          <p className="text-xs text-zinc-400 font-medium">{item.role}</p>
          <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}