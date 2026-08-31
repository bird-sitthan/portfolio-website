import React from 'react';

export default function WorkHistory({ experiences }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Work History</h3>
      <div className="space-y-4">
        {experiences.map((item, idx) => (
          <div key={idx} className="flex justify-between items-start border-b border-zinc-800/60 pb-3">
            <div>
              <h4 className="text-white font-medium text-sm">{item.title}</h4>
              <p className="text-xs text-zinc-400 mt-1">{item.detail}</p>
            </div>
            <span className="text-xs text-zinc-500 whitespace-nowrap ml-4">{item.period}</span>
          </div>
        ))}
      </div>
    </div>
  );
}