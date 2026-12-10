import React from 'react';

export default function WorkHistory({ experiences, isLong }) {
  const displayedExperiences = isLong 
    ? experiences 
    : experiences.filter(item => !item.isLongOnly);

  return (
    <div id="work-history" className="space-y-4 pt-2">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
        Work History
      </h3>
      <div className="space-y-6">
        {displayedExperiences.map((item, idx) => (
          <div 
            key={idx} 
            data-long-only={item.isLongOnly ? '' : undefined}
            className={`space-y-1 transition-all ${
              item.isLongOnly 
                ? 'pl-3 border-l-2 border-emerald-500/70 py-1' 
                : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start text-xs md:text-sm gap-0.5 sm:gap-2">
              <h4 className="text-white font-semibold">
                {item.company} <span className="text-zinc-400 font-normal">— {item.role}</span>
              </h4>
              <span className="text-xs text-zinc-500 whitespace-nowrap">{item.period}</span>
            </div>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}