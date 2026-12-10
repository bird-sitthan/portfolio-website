import React from 'react';

export default function Projects({ projects, isLong }) {
  const displayedProjects = isLong 
    ? projects 
    : projects.filter(item => !item.isLongOnly);

  return (
    <div id="projects" className="space-y-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Featured Projects</h3>
      <div className="space-y-4">
        {displayedProjects.map((item, idx) => (
          <div 
            key={idx} 
            data-long-only={item.isLongOnly ? '' : undefined}
            /* เพิ่มเงื่อนไขไฮไลต์ถ้าเป็นโปรเจกต์เฉพาะหน้า Long */
            className={`p-5 rounded-lg space-y-2 border transition-all ${
              item.isLongOnly 
                ? 'bg-zinc-900/80 border-zinc-800 border-l-2 border-l-emerald-500/70' 
                : 'bg-zinc-900/40 border-zinc-800'
            }`}
          >
            <div className="flex justify-between items-start">
              <h4 className="text-white font-semibold text-sm md:text-base">
                {item.title}
              </h4>
              <span className="text-xs text-zinc-500 whitespace-nowrap ml-2">{item.period}</span>
            </div>
            <p className="text-xs text-zinc-400 font-medium">{item.role}</p>
            <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">{item.description}</p>
            
            {/* Links */}
            <div className="flex flex-wrap gap-4">
              {item.demo && (
                <a
                  href={item.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block pt-1 text-xs text-zinc-400 hover:text-white underline underline-offset-4 transition-colors"
                >
                  Live Demo →
                </a>
              )}
              {item.github && (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block pt-1 text-xs text-zinc-400 hover:text-white underline underline-offset-4 transition-colors"
                >
                  View Repository →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}