import React from 'react';

export default function Education({ education }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Education</h3>
      <div className="space-y-3">
        {education.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center text-xs md:text-sm">
            <div>
              <span className="text-white font-medium">{item.title}</span>
              <span className="text-zinc-400 text-xs ml-2">— {item.detail}</span>
            </div>
            <span className="text-xs text-zinc-500 whitespace-nowrap ml-2">{item.period}</span>
          </div>
        ))}
      </div>
    </div>
  );
}