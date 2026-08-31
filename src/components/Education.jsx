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
            /* ลบ border-b และ bg-emerald-950/10 ออก ให้เหลือเฉพาะ border-l-2 ด้านซ้าย */
            className={`space-y-1 transition-all ${
              item.isLongOnly 
                ? 'pl-3 border-l-2 border-emerald-500/70 py-1' 
                : ''
            }`}
          >
            <div className="flex justify-between items-center text-xs md:text-sm">
              <div>
                <span className="text-white font-medium">{item.title}</span>
                <span className="text-zinc-400 text-xs ml-2">— {item.detail}</span>
              </div>
              <span className="text-xs text-zinc-500 whitespace-nowrap ml-2">{item.period}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}