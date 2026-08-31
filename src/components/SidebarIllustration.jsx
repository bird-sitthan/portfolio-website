import React from 'react';

export default function SidebarIllustration() {
  return (
    <aside className="lg:col-span-5 sticky top-8 self-start">
      <div className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/40 shadow-xl">
        <img 
          src="/picture/bkk-cnx-illustration.png" 
          alt="Bangkok and Chiang Mai Illustration" 
          className="w-full h-auto object-contain rounded-2xl block"
        />
      </div>
    </aside>
  );
}