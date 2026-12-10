import React from 'react';

export default function Education({ education, isLong }) {
  const displayedEducation = isLong 
    ? education 
    : education.filter(item => !item.isLongOnly);

  return (
    <div id="education" className="space-y-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Education</h3>
      <div className="space-y-4">
        {displayedEducation.map((item, idx) => (
          <div 
            key={idx} 
            data-long-only={item.isLongOnly ? '' : undefined}
            className={`space-y-1 transition-all ${
              item.isLongOnly 
                ? 'pl-3 border-l-2 border-emerald-500/70 py-1' 
                : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs md:text-sm gap-0.5 sm:gap-2">
              <div>
                <span className="text-white font-medium">{item.title}</span>
                <span className="text-zinc-400 text-xs ml-1 sm:ml-2">— {item.detail}</span>
              </div>
              <span className="text-xs text-zinc-500 whitespace-nowrap">{item.period}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}