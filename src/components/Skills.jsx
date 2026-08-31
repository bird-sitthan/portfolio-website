import React from 'react';

export default function Skills({ skills }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">Skills & Stack</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span key={index} className="bg-zinc-800/60 border border-zinc-700/50 text-zinc-300 px-3 py-1 rounded text-xs md:text-sm">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}