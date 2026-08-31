import React from 'react';

export default function Header() {
  return (
    <header className="border-b border-zinc-800 pb-6">
      <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
        Sitthan Chariyawattanarut
      </h1>
      <p className="text-zinc-400 mt-2 text-base md:text-lg">
        Software Developer & Digital Creator — Bangkok, Thailand
      </p>
      <div className="flex flex-wrap gap-3 mt-4 text-xs md:text-sm text-zinc-400">
        <a href="mailto:bird.sitthan@gmail.com" className="hover:text-white transition-colors">bird.sitthan@gmail.com</a>
        <span>•</span>
        <a href="https://github.com/bird-sitthan" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">github.com/bird-sitthan</a>
        <span>•</span>
        <span>(+66) 089-153-2725</span>
      </div>
    </header>
  );
}