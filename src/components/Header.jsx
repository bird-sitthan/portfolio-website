import React from 'react';

export default function Header() {
  return (
    <header id="header" className="space-y-2 pt-2 border-b border-zinc-800 pb-6">
      <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
        Sitthan Chariyawattanarut
      </h1>
      <p className="text-zinc-400 font-medium text-sm md:text-base">
        Software Developer & Digital Creator — Bangkok, Thailand
      </p>
      
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs md:text-sm text-zinc-400 pt-1">
        <a href="mailto:bird.sitthan@gmail.com" className="hover:text-white transition-colors">
          bird.sitthan@gmail.com
        </a>
        <span>•</span>
        <a href="https://github.com/bird-sitthan" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
          github.com/bird-sitthan
        </a>
        <span>•</span>
        <span>(+66) 089-153-2725</span>
      </div>
    </header>
  );
}