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
      <div className="space-y-4">
        {displayedExperiences.map((item, idx) => (
          <div 
            key={idx} 
            /* เพิ่มเส้น Accent ซ้ายมือสำหรับรายการที่เป็น Long Only */
            className={`space-y-1 transition-all ${
              item.isLongOnly 
                ? 'pl-3 border-l-2 border-emerald-500/70 py-1 bg-emerald-950/10 rounded-r' 
                : ''
            }`}
          >
            <div className="flex justify-between items-start text-xs md:text-sm">
              <h4 className="text-white font-semibold">
                {item.company} <span className="text-zinc-400 font-normal">— {item.role}</span>
              </h4>
              <span className="text-xs text-zinc-500 whitespace-nowrap ml-2">{item.period}</span>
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